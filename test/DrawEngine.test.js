const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DrawEngine", function () {
  let drawEngine;
  let cryptoDrawNFT;
  let owner;
  let creator;
  let participant1;
  let participant2;

  beforeEach(async function () {
    [owner, creator, participant1, participant2] = await ethers.getSigners();

    // Deploy NFT contract
    const CryptoDrawNFT = await ethers.getContractFactory("CryptoDrawNFT");
    cryptoDrawNFT = await CryptoDrawNFT.deploy();
    await cryptoDrawNFT.waitForDeployment();

    // Deploy DrawEngine contract
    const DrawEngine = await ethers.getContractFactory("DrawEngine");
    drawEngine = await DrawEngine.deploy(owner.address);
    await drawEngine.waitForDeployment();
  });

  describe("Draw Creation", function () {
    it("Should create a draw successfully", async function () {
      const prizeName = "Test Prize";
      const prizeDescription = "A test prize";
      const entryFeeWei = ethers.parseEther("0.001");
      const maxEntries = 10;
      const durationHours = 24;

      await expect(
        drawEngine.connect(creator).createDraw(
          prizeName,
          prizeDescription,
          entryFeeWei,
          maxEntries,
          durationHours,
          ethers.ZeroAddress,
          0
        )
      ).to.emit(drawEngine, "DrawCreated");

      const drawData = await drawEngine.getDraw(1);
      expect(drawData[1]).to.equal(creator.address); // creator
      expect(drawData[2]).to.equal(prizeName); // prizeName
      expect(drawData[4]).to.equal(entryFeeWei); // entryFeeWei
      expect(drawData[5]).to.equal(maxEntries); // maxEntries
    });

    it("Should reject invalid draw parameters", async function () {
      const entryFeeWei = ethers.parseEther("0.001");
      const maxEntries = 10;
      const durationHours = 24;

      // Empty prize name
      await expect(
        drawEngine.connect(creator).createDraw(
          "",
          "Description",
          entryFeeWei,
          maxEntries,
          durationHours,
          ethers.ZeroAddress,
          0
        )
      ).to.be.revertedWith("Prize name required");

      // Zero max entries
      await expect(
        drawEngine.connect(creator).createDraw(
          "Prize",
          "Description",
          entryFeeWei,
          0,
          durationHours,
          ethers.ZeroAddress,
          0
        )
      ).to.be.revertedWith("Max entries must be > 0");
    });
  });

  describe("Draw Participation", function () {
    let drawId;

    beforeEach(async function () {
      // Create a draw
      const tx = await drawEngine.connect(creator).createDraw(
        "Test Prize",
        "A test prize",
        ethers.parseEther("0.001"),
        10,
        24,
        ethers.ZeroAddress,
        0
      );
      const receipt = await tx.wait();
      const event = receipt.logs.find(log =>
        log.topics[0] === ethers.id("DrawCreated(uint256,address,string,uint256,uint256,uint256)")
      );
      drawId = ethers.toBigInt(event.topics[1]);
    });

    it("Should allow users to enter draw", async function () {
      const entryFee = ethers.parseEther("0.001");

      await expect(
        drawEngine.connect(participant1).enterDraw(drawId, { value: entryFee })
      ).to.emit(drawEngine, "ParticipantEntered");

      const drawData = await drawEngine.getDraw(drawId);
      expect(drawData[12]).to.equal(1); // participantCount
    });

    it("Should reject incorrect entry fee", async function () {
      const wrongFee = ethers.parseEther("0.0005");

      await expect(
        drawEngine.connect(participant1).enterDraw(drawId, { value: wrongFee })
      ).to.be.revertedWith("Incorrect entry fee");
    });

    it("Should prevent double entry", async function () {
      const entryFee = ethers.parseEther("0.001");

      await drawEngine.connect(participant1).enterDraw(drawId, { value: entryFee });

      await expect(
        drawEngine.connect(participant1).enterDraw(drawId, { value: entryFee })
      ).to.be.revertedWith("Already entered");
    });
  });

  describe("Winner Selection", function () {
    let drawId;

    beforeEach(async function () {
      // Create a draw
      const tx = await drawEngine.connect(creator).createDraw(
        "Test Prize",
        "A test prize",
        ethers.parseEther("0.001"),
        2,
        1, // 1 hour for testing
        ethers.ZeroAddress,
        0
      );
      const receipt = await tx.wait();
      const event = receipt.logs.find(log =>
        log.topics[0] === ethers.id("DrawCreated(uint256,address,string,uint256,uint256,uint256)")
      );
      drawId = ethers.toBigInt(event.topics[1]);

      // Add participants
      await drawEngine.connect(participant1).enterDraw(drawId, { value: ethers.parseEther("0.001") });
      await drawEngine.connect(participant2).enterDraw(drawId, { value: ethers.parseEther("0.001") });

      // Fast forward time
      await ethers.provider.send("evm_increaseTime", [3601]); // 1 hour + 1 second
      await ethers.provider.send("evm_mine");
    });

    it("Should select winner after draw ends", async function () {
      await expect(
        drawEngine.connect(creator).selectWinner(drawId)
      ).to.emit(drawEngine, "WinnerSelected");

      const drawData = await drawEngine.getDraw(drawId);
      expect(drawData[8]).to.not.equal(ethers.ZeroAddress); // winner should be set
      expect(drawData[9]).to.equal(2); // status should be Completed
    });

    it("Should distribute fees correctly", async function () {
      const initialCreatorBalance = await ethers.provider.getBalance(creator.address);
      const initialPlatformBalance = await ethers.provider.getBalance(owner.address);

      await drawEngine.connect(creator).selectWinner(drawId);

      const finalCreatorBalance = await ethers.provider.getBalance(creator.address);
      const finalPlatformBalance = await ethers.provider.getBalance(owner.address);

      // Creator should receive 90% of entry fees (2 * 0.001 * 0.9 = 0.0018 ETH)
      // Platform should receive 10% (2 * 0.001 * 0.1 = 0.0002 ETH)
      const expectedCreatorShare = ethers.parseEther("0.0018");
      const expectedPlatformShare = ethers.parseEther("0.0002");

      expect(finalCreatorBalance - initialCreatorBalance).to.equal(expectedCreatorShare);
      expect(finalPlatformBalance - initialPlatformBalance).to.equal(expectedPlatformShare);
    });
  });
});

