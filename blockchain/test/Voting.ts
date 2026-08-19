import { expect } from "chai";
import { network } from "hardhat";

describe("Voting Contract", function () {
  async function deployVotingContract() {
    const { ethers } = await network.connect();

    const [organiser, voter1, voter2] =
      await ethers.getSigners();

    const voting =
      await ethers.deployContract("Voting");

    await voting.waitForDeployment();

    return {
      voting,
      organiser,
      voter1,
      voter2,
    };
  }

  it("Should set the deployer as organiser", async function () {
    const { voting, organiser } =
      await deployVotingContract();

    expect(await voting.organiser()).to.equal(
      organiser.address
    );
  });

  it("Should allow organiser to create an election", async function () {
    const { voting } =
      await deployVotingContract();

    const latestBlock =
      await voting.runner?.provider?.getBlock("latest");

    const currentTime =
      latestBlock?.timestamp ?? 0;

    const startTime = currentTime + 10;
    const endTime = currentTime + 3600;

    await voting.createElection(
      "Student Council Election 2026",
      [
        "Alice Johnson",
        "Bob Smith",
        "Charlie Brown",
      ],
      startTime,
      endTime
    );

    expect(
      await voting.electionCount()
    ).to.equal(1n);
  });

  it("Should allow organiser to authorise a voter", async function () {
    const { voting, voter1 } =
      await deployVotingContract();

    const latestBlock =
      await voting.runner?.provider?.getBlock("latest");

    const currentTime =
      latestBlock?.timestamp ?? 0;

    await voting.createElection(
      "Student Council Election",
      ["Alice", "Bob"],
      currentTime + 10,
      currentTime + 3600
    );

    await voting.authoriseVoter(
      1,
      voter1.address
    );

    expect(
      await voting.eligibleVoters(
        1,
        voter1.address
      )
    ).to.equal(true);
  });

  it("Should reject an unauthorised voter", async function () {
    const { voting, voter1 } =
      await deployVotingContract();

    const latestBlock =
      await voting.runner?.provider?.getBlock("latest");

    const currentTime =
      latestBlock?.timestamp ?? 0;

    await voting.createElection(
      "Student Council Election",
      ["Alice", "Bob"],
      currentTime,
      currentTime + 3600
    );

    await expect(
      voting.connect(voter1).castVote(1, 0)
    ).to.be.revertedWith(
      "You are not authorised to vote"
    );
  });

  it("Should prevent duplicate voting", async function () {
    const { voting, voter1 } =
      await deployVotingContract();

    const latestBlock =
      await voting.runner?.provider?.getBlock("latest");

    const currentTime =
      latestBlock?.timestamp ?? 0;

    await voting.createElection(
      "Student Council Election",
      ["Alice", "Bob"],
      currentTime,
      currentTime + 3600
    );

    await voting.authoriseVoter(
      1,
      voter1.address
    );

    await voting
      .connect(voter1)
      .castVote(1, 0);

    await expect(
      voting
        .connect(voter1)
        .castVote(1, 1)
    ).to.be.revertedWith(
      "You have already voted"
    );
  });

  it("Should allow a voter to change vote before deadline", async function () {
    const { voting, voter1 } =
      await deployVotingContract();

    const latestBlock =
      await voting.runner?.provider?.getBlock("latest");

    const currentTime =
      latestBlock?.timestamp ?? 0;

    await voting.createElection(
      "Student Council Election",
      ["Alice", "Bob"],
      currentTime,
      currentTime + 3600
    );

    await voting.authoriseVoter(
      1,
      voter1.address
    );

    await voting
      .connect(voter1)
      .castVote(1, 0);

    await voting
      .connect(voter1)
      .changeVote(1, 1);

    expect(
      await voting.voteCount(1, 0)
    ).to.equal(0n);

    expect(
      await voting.voteCount(1, 1)
    ).to.equal(1n);
  });

  it("Should return election results", async function () {
    const { voting, voter1, voter2 } =
      await deployVotingContract();

    const latestBlock =
      await voting.runner?.provider?.getBlock("latest");

    const currentTime =
      latestBlock?.timestamp ?? 0;

    await voting.createElection(
      "Student Council Election",
      ["Alice", "Bob"],
      currentTime,
      currentTime + 3600
    );

    await voting.authoriseVoter(
      1,
      voter1.address
    );

    await voting.authoriseVoter(
      1,
      voter2.address
    );

    await voting
      .connect(voter1)
      .castVote(1, 0);

    await voting
      .connect(voter2)
      .castVote(1, 1);

    const results =
      await voting.getResults(1);

    expect(results[1][0]).to.equal(1n);
    expect(results[1][1]).to.equal(1n);
  });
});