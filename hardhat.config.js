require("dotenv").config();
require("@nomicfoundation/hardhat-toolbox");

const sepoliaUrl = process.env.SEPOLIA_URL || process.env.ALCHEMY_SEPOLIA_URL;
const privateKey = process.env.PRIVATE_KEY || process.env.WALLET_PRIVATE_KEY;

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.17",
  networks: sepoliaUrl && privateKey
    ? { sepolia: { url: sepoliaUrl, accounts: [privateKey] } }
    : {}
};
