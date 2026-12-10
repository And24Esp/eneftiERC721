async function main() {
  const MyToken = await hre.ethers.getContractFactory("MyToken");

  const nft = await MyToken.deploy();
  await nft.deployed();

  console.log("NFT deployed to:", nft.address);

  const [signer] = await hre.ethers.getSigners();
  const metadataUri = process.env.NFT_METADATA_URI;
  const mintTransaction = await nft.safeMint(await signer.getAddress(), metadataUri);
  await mintTransaction.wait();

  console.log("NFT minted to:", await signer.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });