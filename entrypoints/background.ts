// noinspection JSUnusedGlobalSymbols

import {ethers} from "ethers";
import {storage} from '#imports';
import {Tokens} from "@/components/tokens";
import {Chain, Chains,ChainTransaction} from "@/components/chains";
import {onMessage,sendMessage} from "@/components/messaging";

const contractMap = new Map<string, ethers.Contract>();
const chainsMap = new Map<string, Chain>();
const chainMap: Map<string, ethers.WebSocketProvider> = new Map<string, ethers.WebSocketProvider>();

for (let chain of Chains) {
    chainsMap.set(chain.id, chain)
}

const abi: string[] = [
    "function decimals() view returns (uint8)",
    // "function symbol() view returns (string)",
    // "function balanceOf(address addr) view returns (uint)",
    // "function transfer(address to, uint amount) returns (bool)",
    "event Transfer(address indexed from, address indexed to, uint256 value)"
]


// noinspection JSUnusedGlobalSymbols
export default defineBackground(() => {
    let currentChain:Chain|null = null;

    function initWeb3(chain: Chain) {
        console.log(chain)
        let provider: ethers.WebSocketProvider | undefined = chainMap.get(chain.id);
        if (provider === undefined || provider === null) {
            provider = new ethers.WebSocketProvider(chain.rpcUrl);
            chainMap.set(chain.id, provider)
        } else {
            //provider.pause()
            if (provider.paused) {
                provider.resume()
            }
        }

        initSubEvent(provider).then().catch(e => {
            console.log('---1---->'+e)
        });

        initSubTransaction(provider).then().catch(e => {
            console.log('---2---->'+e)
        });
        currentChain = chain;
        return true
    }

    async function sendChainTransaction(chainTraMessage:ChainTransaction){
        await sendMessage('chainMessage', chainTraMessage)
    }

    async function initSubEvent(provider: ethers.WebSocketProvider) {
        let i=0;
        for (let token of Tokens) {
            if (i>20){
                break
            }
            let contract: ethers.Contract = new ethers.Contract(token.id, abi, provider)
            contractMap.set(token.id, contract);

            if (token.decimal === null) {
                token.decimal = await getTokenDecimals(token.id);
            }

            contract.on('Transfer', async (from, to, value, event:ethers.ContractEventPayload) => {
                try {
                    let transactionHash: string = event.log.transactionHash;
                    let thatToken = token;
                    let name = thatToken.name;
                    console.log(from, from, to, value, event, token);
                    const amount = ethers.formatUnits(value, thatToken.decimal as number)
                    console.log(`${transactionHash} ${from} => ${to}: ${amount} ${name}`);
                    await sendChainTransaction({
                        tx: transactionHash,
                        from: from,
                        to: to,
                        amount: amount.toString(),
                        tokenId: token.id,
                        tokenName: token.name,
                        tokenIco: token.tokenIco,
                        tokenToUsd: token.priceUsd,
                        chainName: currentChain?.name as string
                    });
                }catch (e) {
                    console.error(e);
                }
            }).catch(e => {
                console.error(e)
            });
            i++;
        }
    }

    async function initSubTransaction(provider: ethers.WebSocketProvider) {
        provider.on('pending',  async (txHash: string) => {
            try {
                let transaction: ethers.TransactionResponse | null = await provider.getTransaction(txHash);
                if (transaction === null) {
                    return
                }

                let hash: string = transaction.hash;
                let to: string | null | undefined = transaction?.to;
                let from: string = transaction?.from;
                let data: string = transaction?.data;
                let value: bigint = transaction?.value;
                let amount: string = ethers.formatEther(value)
                if (data.toLowerCase() !== '0x' || value === 0n || to === null || to === undefined) {
                    return
                }
                console.log(`${hash} ${from} => ${to}: ${amount} ETH`);
                await sendChainTransaction({
                    tx: hash,
                    from: from,
                    to: to,
                    amount: amount,
                    tokenId: currentChain?.baseCoin as string,
                    tokenName: currentChain?.baseCoin as string,
                    tokenIco: "",
                    tokenToUsd: "",
                    chainName: currentChain?.name as string
                });

            }catch (e){
                console.log(e)
            }

        }).catch(e => {
            console.log(e)
        });
    }


    async function getTokenDecimals(tokenId: string) {
        try {
            let contract = contractMap.get(tokenId);
            if (contract === undefined || contract === null) {
                return 18
            }
            let newVar = (await contract.decimals());
            console.log(newVar.typeof())
            return newVar;
        }catch (e) {
            console.error(e);
            return 18
        }
    }


    storage.getItem<string>('local:selectChainId').then((chainId) => {
        console.log(chainId)
        if (chainId === null){
            return;
        }
        let chain = chainsMap.get(chainId);
        if (chain === null || chain === undefined) {
            return;
        }
        initWeb3(chain);
    });

    onMessage('selectChainChange', (message )=>{
        let data = message.data;
        if (data === null || data === undefined) {
            return;
        }
        return initWeb3(data);
    })

});
