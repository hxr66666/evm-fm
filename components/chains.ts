export type Chain = {
    id: string,
    name: string,
    logIco: string
    rpcUrl: string
    baseCoin: string
}

export type ChainTransaction = {
    tx: string,
    from: string,
    to: string
    amount: string
    tokenId: string
    tokenName: string
    tokenIco: string
    tokenToUsd: string
    chainName:string|null
}

export const Chains: Chain[] = [
    {id:"ETH",name:"ETH",logIco:"",rpcUrl:"",baseCoin:"ETH"},
    {id:"BSC",name:"BNB",logIco:"",rpcUrl:"",baseCoin:"BNB"},
]