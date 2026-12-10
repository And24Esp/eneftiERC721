# Mint an NFT

This project deploys an ERC-721 contract to Sepolia and mints one token to the
wallet configured in `.env`.

## Requirements

- Node.js and npm
- A Sepolia RPC URL (for example, from Alchemy)
- A test wallet with Sepolia ETH

## Setup

Install dependencies and make a local environment file:

```powershell
npm.cmd install
Copy-Item .env.example .env
```

Set `SEPOLIA_URL` and `PRIVATE_KEY` in `.env`. Use a test wallet only, and never
commit or share `.env`. The config also accepts the older variable names
`ALCHEMY_SEPOLIA_URL` and `WALLET_PRIVATE_KEY`.

Compile the contract:

```powershell
npm.cmd run compile
```

## Metadata

The deploy script uses the metadata URI in `NFT_METADATA_URI`. If it is unset,
it uses the sample URI in `scripts/deploy.js`. Set it to the IPFS URI of your
own NFT metadata before deploying.

The optional `ipfs/upload.js` helper uploads its example metadata through a
local IPFS HTTP API. Update the image URL and metadata first, and make sure an
IPFS node exposing that API is running before executing:

```powershell
node ipfs/upload.js
```

Use the returned CID to set `NFT_METADATA_URI=ipfs://<metadata-cid>` in `.env`.

## Deploy and mint

Run:

```powershell
npm.cmd run deploy:sepolia
```

The script deploys `MyToken`, then mints a token to the configured wallet and
waits for the mint transaction to be mined. The wallet must be the contract
owner to call `safeMint`.

## Deployment results

Tests have been minted in the Sepolia Network to the following address: 0x75bE4dc2c9ae44581abcA87E89a66d3006AfC225