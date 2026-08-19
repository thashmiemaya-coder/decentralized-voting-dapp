// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Voting {

    address public organiser;
    uint256 public electionCount;

    constructor() {
        organiser = msg.sender;
    }

    struct Election {
        uint256 id;
        string title;
        string[] candidates;
        uint256 startTime;
        uint256 endTime;
        bool exists;
    }

    mapping(uint256 => Election) public elections;

    mapping(uint256 => mapping(address => bool)) public eligibleVoters;

    mapping(uint256 => mapping(address => bool)) public hasVoted;

    mapping(uint256 => mapping(address => uint256)) public voterChoice;

    mapping(uint256 => mapping(uint256 => uint256)) public voteCount;

    event ElectionCreated(
        uint256 electionId,
        string title,
        uint256 startTime,
        uint256 endTime
    );

    event VoterAuthorised(
        uint256 electionId,
        address voter
    );

    event VoteCast(
        uint256 electionId,
        address voter,
        uint256 candidateIndex
    );

    event VoteChanged(
        uint256 electionId,
        address voter,
        uint256 oldCandidateIndex,
        uint256 newCandidateIndex
    );

    modifier onlyOrganiser() {
        require(
            msg.sender == organiser,
            "Only organiser can perform this action"
        );
        _;
    }

    modifier electionExists(uint256 electionId) {
        require(
            elections[electionId].exists,
            "Election does not exist"
        );
        _;
    }

    modifier onlyEligible(uint256 electionId) {
        require(
            eligibleVoters[electionId][msg.sender],
            "You are not authorised to vote"
        );
        _;
    }

    modifier withinVotingPeriod(uint256 electionId) {
        require(
            block.timestamp >= elections[electionId].startTime,
            "Election has not started"
        );

        require(
            block.timestamp <= elections[electionId].endTime,
            "Election has ended"
        );

        _;
    }

    function createElection(
        string memory title,
        string[] memory candidates,
        uint256 startTime,
        uint256 endTime
    ) public onlyOrganiser {

        require(
            bytes(title).length > 0,
            "Election title is required"
        );

        require(
            candidates.length >= 2,
            "At least two candidates are required"
        );

        require(
            endTime > startTime,
            "End time must be after start time"
        );

        electionCount++;

        Election storage newElection = elections[electionCount];

        newElection.id = electionCount;
        newElection.title = title;
        newElection.startTime = startTime;
        newElection.endTime = endTime;
        newElection.exists = true;

        for (uint256 i = 0; i < candidates.length; i++) {
            newElection.candidates.push(candidates[i]);
        }

        emit ElectionCreated(
            electionCount,
            title,
            startTime,
            endTime
        );
    }

    function authoriseVoter(
        uint256 electionId,
        address voter
    )
        public
        onlyOrganiser
        electionExists(electionId)
    {
        require(
            voter != address(0),
            "Invalid wallet address"
        );

        eligibleVoters[electionId][voter] = true;

        emit VoterAuthorised(
            electionId,
            voter
        );
    }

    function castVote(
        uint256 electionId,
        uint256 candidateIndex
    )
        public
        electionExists(electionId)
        onlyEligible(electionId)
        withinVotingPeriod(electionId)
    {
        require(
            !hasVoted[electionId][msg.sender],
            "You have already voted"
        );

        require(
            candidateIndex <
                elections[electionId].candidates.length,
            "Invalid candidate"
        );

        hasVoted[electionId][msg.sender] = true;

        voterChoice[electionId][msg.sender] =
            candidateIndex;

        voteCount[electionId][candidateIndex]++;

        emit VoteCast(
            electionId,
            msg.sender,
            candidateIndex
        );
    }

    function changeVote(
        uint256 electionId,
        uint256 newCandidateIndex
    )
        public
        electionExists(electionId)
        onlyEligible(electionId)
        withinVotingPeriod(electionId)
    {
        require(
            hasVoted[electionId][msg.sender],
            "You have not voted yet"
        );

        require(
            newCandidateIndex <
                elections[electionId].candidates.length,
            "Invalid candidate"
        );

        uint256 oldCandidateIndex =
            voterChoice[electionId][msg.sender];

        require(
            oldCandidateIndex != newCandidateIndex,
            "Please select a different candidate"
        );

        voteCount[electionId][oldCandidateIndex]--;

        voteCount[electionId][newCandidateIndex]++;

        voterChoice[electionId][msg.sender] =
            newCandidateIndex;

        emit VoteChanged(
            electionId,
            msg.sender,
            oldCandidateIndex,
            newCandidateIndex
        );
    }

    function getCandidates(
        uint256 electionId
    )
        public
        view
        electionExists(electionId)
        returns (string[] memory)
    {
        return elections[electionId].candidates;
    }

    function getResults(
        uint256 electionId
    )
        public
        view
        electionExists(electionId)
        returns (
            string[] memory candidates,
            uint256[] memory votes
        )
    {
        Election storage election =
            elections[electionId];

        uint256 length =
            election.candidates.length;

        uint256[] memory results =
            new uint256[](length);

        for (uint256 i = 0; i < length; i++) {
            results[i] =
                voteCount[electionId][i];
        }

        return (
            election.candidates,
            results
        );
    }
}