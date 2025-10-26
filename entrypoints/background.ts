// noinspection JSUnusedGlobalSymbols

import {Contract, ContractEventPayload, formatEther, parseUnits, TransactionResponse, WebSocketProvider} from "ethers";
import {storage} from '#imports';
import {Tokens} from "@/components/tokens";
import {Chain, Chains,ChainTransaction} from "@/components/chains";
import {onMessage,sendMessage} from "@/components/messaging";

const contractMap = new Map<string, Contract>();
const chainsMap = new Map<string, Chain>();
const chainMap: Map<string, WebSocketProvider> = new Map<string, WebSocketProvider>();

const abi: string[] = [
    "function decimals() view returns (string)",
    "function symbol() view returns (string)",
    "function balanceOf(address addr) view returns (uint)",
    "function transfer(address to, uint amount) returns (bool)",
    "event Transfer(address indexed from, address indexed to, uint amount)"
]


// noinspection JSUnusedGlobalSymbols
export default defineBackground(() => {

    console.log('Hello background!', {id: browser.runtime.id});

    let currentChain:Chain|null = null;

    for (let chain of Chains) {
        chainsMap.set(chain.id, chain)
    }

    function initWeb3(chain: Chain) {
        let provider: WebSocketProvider | undefined = chainMap.get(chain.id);
        if (provider === undefined || provider === null) {
            provider = new WebSocketProvider(chain.rpcUrl);
            chainMap.set(chain.id, provider)
        } else {
            //provider.pause()
            if (provider.paused) {
                provider.resume()
            }
        }

        initSubEvent(provider).then().catch(e => {
            console.log(e)
        });

        initSubTransaction(provider).then().catch(e => {
            console.log(e)
        });
        currentChain = chain;
        return true
    }

    async function sendChainTransaction(chainTraMessage:ChainTransaction){
        await sendMessage('chainMessage', chainTraMessage)
    }

    async function initSubEvent(provider: WebSocketProvider) {
        for (let token of Tokens) {
            let contract: Contract = new Contract(token.id, abi, provider)
            contractMap.set(token.id, contract);


            if (token.decimal === null) {
                token.decimal = await getTokenDecimals(token.id);
            }

            contract.on(contract.filters.Transfer, (from: string, to: string, amount, event: ContractEventPayload) => {
                let transactionHash: string = event.log.transactionHash;
                let thatToken = token;
                let name = thatToken.name;
                const amount1 = parseUnits(amount, thatToken.decimal as number)
                console.log(`${transactionHash} ${from} => ${to}: ${amount1} ${name}`);
                sendChainTransaction({
                    tx: transactionHash,
                    from: from,
                    to: to,
                    amount: amount1.toString(),
                    tokenId: token.id,
                    tokenName: token.name,
                    tokenIco: token.tokenIco,
                    tokenToUsd: token.priceUsd,
                    chainName: currentChain?.name as string
                });
            }).catch(e => {
                console.log(e)
            });
        }
    }

    async function initSubTransaction(provider: WebSocketProvider) {
        provider.on('',  async (txHash: string) => {
            let transaction: TransactionResponse | null = await provider.getTransaction(txHash);
            if (transaction === null) {
                return
            }

            let hash: string = transaction.hash;
            let to: string | null | undefined = transaction?.to;
            let from: string = transaction?.from;
            let data: string = transaction?.data;
            let value: bigint = transaction?.value;
            let amount: string = formatEther(value)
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

        }).catch(e => {
            console.log(e)
        });
    }


    async function getTokenDecimals(tokenId: string) {
        let contract = contractMap.get(tokenId);
        if (contract === undefined || contract === null) {
            return 18
        }
        return (await contract.decimals()) as number;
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
