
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

export const Chains: Chain[] =[
  {
    "id": "0x1",
    "baseCoin": "eth",
    "logIco": "",
    "name": "Ethereum",
    "rpcUrl": "wss://ethereum-rpc.publicnode.com"
  },
  {
    "id": "0x38",
    "baseCoin": "bnb",
    "logIco": "",
    "name": "BSC",
    "rpcUrl": "wss://bsc-rpc.publicnode.com"
  },
  {
    "id": "0x89",
    "baseCoin": "pol",
    "logIco": "",
    "name": "Polygon",
    "rpcUrl": "wss://polygon-heimdall-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "sui-rpc",
    "baseCoin": "sui",
    "logIco": "",
    "name": "Sui",
    "rpcUrl": "wss://sui-rpc.publicnode.com"
  },
  {
    "id": "0x2105",
    "baseCoin": "base",
    "logIco": "",
    "name": "Base",
    "rpcUrl": "wss://base-rpc.publicnode.com"
  },
  {
    "id": "osmosis-1",
    "baseCoin": "osmo",
    "logIco": "",
    "name": "Osmosis",
    "rpcUrl": "wss://osmosis-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0xA4B1",
    "baseCoin": "arb",
    "logIco": "",
    "name": "Arbitrum",
    "rpcUrl": "wss://arbitrum-nova-rpc.publicnode.com"
  },
  {
    "id": "0xA86A",
    "baseCoin": "avax",
    "logIco": "",
    "name": "Avalanche",
    "rpcUrl": "wss://avalanche-c-chain-rpc.publicnode.com"
  },
  {
    "id": "0x384",
    "baseCoin": "sol",
    "logIco": "",
    "name": "Solana",
    "rpcUrl": "wss://solana-rpc.publicnode.com"
  },
  {
    "id": "injective-1",
    "baseCoin": "inj",
    "logIco": "",
    "name": "Injective",
    "rpcUrl": "wss://injective-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0xA",
    "baseCoin": "op",
    "logIco": "",
    "name": "Optimism",
    "rpcUrl": "wss://optimism-rpc.publicnode.com"
  },
  {
    "id": "0x171",
    "baseCoin": "pls",
    "logIco": "",
    "name": "PulseChain",
    "rpcUrl": "wss://pulsechain-rpc.publicnode.com"
  },
  {
    "id": "pacific-1",
    "baseCoin": "sei",
    "logIco": "",
    "name": "Sei",
    "rpcUrl": "wss://sei-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "dydx-mainnet-1",
    "baseCoin": "dydx",
    "logIco": "",
    "name": "dYdX",
    "rpcUrl": "wss://dydx-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0xE708",
    "baseCoin": "linea",
    "logIco": "",
    "name": "Linea",
    "rpcUrl": "wss://linea-rpc.publicnode.com"
  },
  {
    "id": "0x19",
    "baseCoin": "cronos",
    "logIco": "",
    "name": "Cronos",
    "rpcUrl": "wss://cronos-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0xCC",
    "baseCoin": "opbnb",
    "logIco": "",
    "name": "opBNB",
    "rpcUrl": "wss://opbnb-rpc.publicnode.com"
  },
  {
    "id": "phoenix-1",
    "baseCoin": "luna",
    "logIco": "",
    "name": "Terra",
    "rpcUrl": "wss://terra-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "columbus-5",
    "baseCoin": "lunc",
    "logIco": "",
    "name": "Terra Classic",
    "rpcUrl": "wss://terra-classic-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "secret-4",
    "baseCoin": "orai",
    "logIco": "",
    "name": "Oraichain",
    "rpcUrl": "wss://oraichain-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x13E31",
    "baseCoin": "blast",
    "logIco": "",
    "name": "Blast",
    "rpcUrl": "wss://blast-rpc.publicnode.com"
  },
  {
    "id": "0x92",
    "baseCoin": "s",
    "logIco": "",
    "name": "Sonic",
    "rpcUrl": "wss://sonic-rpc.publicnode.com:443"
  },
  {
    "id": "0x64",
    "baseCoin": "gno",
    "logIco": "",
    "name": "Gnosis",
    "rpcUrl": "wss://gnosis-rpc.publicnode.com"
  },
  {
    "id": "kaiyo-1",
    "baseCoin": "kuji",
    "logIco": "",
    "name": "Kujira",
    "rpcUrl": "wss://kujira-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x82",
    "baseCoin": "uni",
    "logIco": "",
    "name": "Unichain",
    "rpcUrl": "wss://unichain-rpc.publicnode.com"
  },
  {
    "id": "kava_2222-10",
    "baseCoin": "kava",
    "logIco": "",
    "name": "Kava",
    "rpcUrl": "wss://kava-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "cosmoshub-4",
    "baseCoin": "atom",
    "logIco": "",
    "name": "Cosmos",
    "rpcUrl": "wss://cosmos-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x138de",
    "baseCoin": "bera",
    "logIco": "",
    "name": "Berachain",
    "rpcUrl": "wss://berachain-rpc.publicnode.com"
  },
  {
    "id": "neutron-1",
    "baseCoin": "ntrn",
    "logIco": "",
    "name": "Neutron",
    "rpcUrl": "wss://neutron-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x82750",
    "baseCoin": "scroll",
    "logIco": "",
    "name": "Scroll",
    "rpcUrl": "wss://scroll-rpc.publicnode.com"
  },
  {
    "id": "0x1388",
    "baseCoin": "mnt",
    "logIco": "",
    "name": "Mantle",
    "rpcUrl": "wss://mantle-rpc.publicnode.com"
  },
  {
    "id": "0x504",
    "baseCoin": "glmr",
    "logIco": "",
    "name": "Moonbeam",
    "rpcUrl": "wss://moonbeam-rpc.publicnode.com"
  },
  {
    "id": "coreum-mainnet-1",
    "baseCoin": "core",
    "logIco": "",
    "name": "Coreum",
    "rpcUrl": "wss://coreum-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x28C58",
    "baseCoin": "taiko",
    "logIco": "",
    "name": "Taiko",
    "rpcUrl": "wss://taiko-rpc.publicnode.com"
  },
  {
    "id": "0x2329",
    "baseCoin": "evmos",
    "logIco": "",
    "name": "Evmos",
    "rpcUrl": "wss://evmos-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x15B38",
    "baseCoin": "chz",
    "logIco": "",
    "name": "Chiliz",
    "rpcUrl": "wss://chiliz-rpc.publicnode.com"
  },
  {
    "id": "celestia",
    "baseCoin": "tia",
    "logIco": "",
    "name": "Celestia",
    "rpcUrl": "wss://celestia-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0xa4ec",
    "baseCoin": "celo",
    "logIco": "",
    "name": "Celo",
    "rpcUrl": "wss://celo-rpc.publicnode.com"
  },
  {
    "id": "polkadot-rpc",
    "baseCoin": "dot",
    "logIco": "",
    "name": "Polkadot",
    "rpcUrl": "wss://polkadot-rpc.publicnode.com"
  },
  {
    "id": "haqq_11235-1",
    "baseCoin": "islm",
    "logIco": "",
    "name": "HAQQ",
    "rpcUrl": "wss://haqq-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0xfc",
    "baseCoin": "frxETH",
    "logIco": "",
    "name": "Fraxtal",
    "rpcUrl": "wss://fraxtal-rpc.publicnode.com:443"
  },
  {
    "id": "0x44C",
    "baseCoin": "dym",
    "logIco": "",
    "name": "Dymension",
    "rpcUrl": "wss://dymension-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x505",
    "baseCoin": "movr",
    "logIco": "",
    "name": "Moonriver",
    "rpcUrl": "wss://moonriver-rpc.publicnode.com"
  },
  {
    "id": "peaq-mainnet-rpc",
    "baseCoin": "peaq",
    "logIco": "",
    "name": "Peaq",
    "rpcUrl": "wss://peaq-rpc.publicnode.com"
  },
  {
    "id": "bbn-1",
    "baseCoin": "baby",
    "logIco": "",
    "name": "Babylon",
    "rpcUrl": "wss://babylon-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "kusama-rpc",
    "baseCoin": "ksm",
    "logIco": "",
    "name": "Kusama",
    "rpcUrl": "wss://kusama-rpc.publicnode.com"
  },
  {
    "id": "0x74C",
    "baseCoin": "sone",
    "logIco": "",
    "name": "Soneium",
    "rpcUrl": "wss://soneium-rpc.publicnode.com"
  },
  {
    "id": "juno-1",
    "baseCoin": "juno",
    "logIco": "",
    "name": "Juno",
    "rpcUrl": "wss://juno-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x440",
    "baseCoin": "metis",
    "logIco": "",
    "name": "Metis",
    "rpcUrl": "wss://metis-rpc.publicnode.com:443"
  },
  {
    "id": "stargaze-1",
    "baseCoin": "stars",
    "logIco": "",
    "name": "Stargaze",
    "rpcUrl": "wss://stargaze-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "stride-1",
    "baseCoin": "strd",
    "logIco": "",
    "name": "Stride",
    "rpcUrl": "wss://stride-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "crypto-org-chain-mainnet-1",
    "baseCoin": "cro",
    "logIco": "",
    "name": "Cronos PoS Chain",
    "rpcUrl": "wss://cronos-pos-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "akashnet-2",
    "baseCoin": "akt",
    "logIco": "",
    "name": "Akash Network",
    "rpcUrl": "wss://akash-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "elys-1",
    "baseCoin": "elys",
    "logIco": "",
    "name": "Elys Network",
    "rpcUrl": "wss://elys-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "chihuahua-1",
    "baseCoin": "huahua",
    "logIco": "",
    "name": "Chihuahua",
    "rpcUrl": "wss://chihuahua-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x13A7",
    "baseCoin": "somnia",
    "logIco": "",
    "name": "Somnia",
    "rpcUrl": "wss://somnia-rpc.publicnode.com"
  },
  {
    "id": "omniflixhub-1",
    "baseCoin": "flix",
    "logIco": "",
    "name": "OmniFlix Network",
    "rpcUrl": "wss://omniflix-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "cataclysm-1",
    "baseCoin": "nibi",
    "logIco": "",
    "name": "Nibiru",
    "rpcUrl": "wss://nibiru-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "cassiospc-1",
    "baseCoin": "saga",
    "logIco": "",
    "name": "Saga",
    "rpcUrl": "wss://saga-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "mantle-1",
    "baseCoin": "mntl",
    "logIco": "",
    "name": "AssetMantle",
    "rpcUrl": "wss://asset-mantle-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "sentinelhub-2",
    "baseCoin": "dvpn",
    "logIco": "",
    "name": "Sentinel",
    "rpcUrl": "wss://sentinel-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "migaloo-1",
    "baseCoin": "whale",
    "logIco": "",
    "name": "Migaloo",
    "rpcUrl": "wss://migaloo-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "teritori-1",
    "baseCoin": "tori",
    "logIco": "",
    "name": "Teritori",
    "rpcUrl": "wss://teritori-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "tenet_1559-1",
    "baseCoin": "tenet",
    "logIco": "",
    "name": "Tenet",
    "rpcUrl": "wss://tenet-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "irishub-1",
    "baseCoin": "iris",
    "logIco": "",
    "name": "IRISnet",
    "rpcUrl": "wss://iris-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "axelar-dojo-1",
    "baseCoin": "axl",
    "logIco": "",
    "name": "Axelar",
    "rpcUrl": "wss://axelar-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "pirin-1",
    "baseCoin": "nls",
    "logIco": "",
    "name": "Nolus",
    "rpcUrl": "wss://nolus-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "core-1",
    "baseCoin": "xprt",
    "logIco": "",
    "name": "Persistence",
    "rpcUrl": "wss://persistence-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "atomone-mainnet",
    "baseCoin": "atone",
    "logIco": "",
    "name": "AtomOne",
    "rpcUrl": "wss://atomone-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "fetchhub-4",
    "baseCoin": "fet",
    "logIco": "",
    "name": "Fetch.ai",
    "rpcUrl": "wss://fetch-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "shentu-2.2",
    "baseCoin": "ctk",
    "logIco": "",
    "name": "Shentu",
    "rpcUrl": "wss://shentu-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "avail-rpc",
    "baseCoin": "avail",
    "logIco": "",
    "name": "Avail",
    "rpcUrl": "wss://avail-rpc.publicnode.com"
  },
  {
    "id": "sifchain-1",
    "baseCoin": "rowan",
    "logIco": "",
    "name": "Sifchain",
    "rpcUrl": "wss://sifchain-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x534e5f474f45524c49",
    "baseCoin": "stark",
    "logIco": "",
    "name": "Starknet",
    "rpcUrl": "wss://starknet-rpc.publicnode.com"
  },
  {
    "id": "reb_1111-1",
    "baseCoin": "rebus",
    "logIco": "",
    "name": "Rebus",
    "rpcUrl": "wss://rebus-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "quicksilver-2",
    "baseCoin": "qck",
    "logIco": "",
    "name": "Quicksilver",
    "rpcUrl": "wss://quicksilver-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "lava-1",
    "baseCoin": "lava",
    "logIco": "",
    "name": "Lava Network",
    "rpcUrl": "wss://lava-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "comdex-1",
    "baseCoin": "cmdx",
    "logIco": "",
    "name": "Comdex",
    "rpcUrl": "wss://comdex-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "bitcanna-1",
    "baseCoin": "bcna",
    "logIco": "",
    "name": "BitCanna",
    "rpcUrl": "wss://bitcanna-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "regen-1",
    "baseCoin": "regen",
    "logIco": "",
    "name": "Regen",
    "rpcUrl": "wss://regen-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x39",
    "baseCoin": "sys",
    "logIco": "",
    "name": "Syscoin",
    "rpcUrl": "wss://syscoin-evm-rpc.publicnode.com"
  },
  {
    "id": "titan-1",
    "baseCoin": "atolo",
    "logIco": "",
    "name": "RIZON",
    "rpcUrl": "wss://rizon-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "passage-1",
    "baseCoin": "pasg",
    "logIco": "",
    "name": "Passage",
    "rpcUrl": "wss://passage-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "lumera-mainnet-1",
    "baseCoin": "ulume",
    "logIco": "",
    "name": "Lumera",
    "rpcUrl": "wss://lumera-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x25",
    "baseCoin": "xpla",
    "logIco": "",
    "name": "XPLA",
    "rpcUrl": "wss://xpla-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "cheqd-mainnet-1",
    "baseCoin": "cheq",
    "logIco": "",
    "name": "Cheqd",
    "rpcUrl": "wss://cheqd-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "bitway-mainnet",
    "baseCoin": "bitway",
    "logIco": "",
    "name": "Bitway",
    "rpcUrl": "wss://bitway-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "vota-ash",
    "baseCoin": "dora",
    "logIco": "",
    "name": "Dora Factory",
    "rpcUrl": "wss://dora-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "sgn-3",
    "baseCoin": "celr",
    "logIco": "",
    "name": "Celer Network",
    "rpcUrl": "wss://celer-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "analog-rpc",
    "baseCoin": "anlog",
    "logIco": "",
    "name": "Analog",
    "rpcUrl": "wss://analog-rpc.publicnode.com"
  },
  {
    "id": "panacea-3",
    "baseCoin": "med",
    "logIco": "",
    "name": "Medibloc",
    "rpcUrl": "wss://medibloc-rpc.publicnode.com:443/websocket"
  },
  {
    "id": "0x142D",
    "baseCoin": "ftn",
    "logIco": "",
    "name": "Bahamut",
    "rpcUrl": "wss://bahamut-rpc.publicnode.com"
  },
  {
    "id": "manta-atlantic-mainnet-rpc",
    "baseCoin": "manta",
    "logIco": "",
    "name": "Manta",
    "rpcUrl": "wss://manta-atlantic-rpc.publicnode.com"
  },
  {
    "id": "0x4e454152",
    "baseCoin": "aurora",
    "logIco": "",
    "name": "Aurora",
    "rpcUrl": "wss://aurora-rpc.publicnode.com"
  }
]