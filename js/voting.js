app.controller("votingController", function($scope) {

    var studentId = sessionStorage.getItem("loggedInUser");

    var users = JSON.parse(localStorage.getItem("users")) || [];

    var currentUser = users.find(function(user) {
        return user.studentId === studentId;
    });

    if (!currentUser) {
        window.location.replace("login.html");
        return;
    }

    $scope.currentUser = currentUser;

   $scope.logout = function() {

    sessionStorage.removeItem("loggedInUser");

    window.location.replace("index.html");

};
    var candidates=[
        {
            id:1,
            name:"Rohit Sharma",
            party: "Hitman Vikas Party",
            symbol: "🦁",
            image:"images/rohit.png",
            votes:0

        },
        {
            id:2,
            name:"Virat Kohli",
            party:"King Sena",
            symbol:"👑",
            image: "images/virat.png",
            votes:0

        },
        {
             id:3,
            name:"vaibhav suryavanshi",
            party:"Yuth Power",
            symbol:"🐣",
            image: "images/vaibhav.png",
            votes:0
        }
    ];
    var oldCandidates = JSON.parse(
    localStorage.getItem("candidates")
) || [];

candidates.forEach(function(candidate) {

    var old = oldCandidates.find(function(c) {
        return c.id === candidate.id &&
               c.name.toLowerCase() === candidate.name.toLowerCase();
    });

    if (old) {
        candidate.votes = old.votes;
    }

});

localStorage.setItem(
    "candidates",
    JSON.stringify(candidates)
);

$scope.candidates = candidates;

$scope.castVote = function(candidate) {

    if ($scope.currentUser.hasVoted) {
        alert("You have already voted!");
        return;
    }

    var confirmation = confirm(
        "Are you sure you want to vote for " +
        candidate.name + "?"
    );

    if (!confirmation) {
        return;
    }

    var savedUsers = JSON.parse(localStorage.getItem("users")) || [];

    var voter = savedUsers.find(function(user) {
        return user.studentId === studentId;
    });

    if (!voter || voter.hasVoted) {
        alert("Voting is not allowed!");
        return;
    }

    var savedCandidates = JSON.parse(
        localStorage.getItem("candidates")
    ) || [];

    var selected = savedCandidates.find(function(c) {
        return c.id === candidate.id;
    });

    if (!selected) {
        alert("Candidate not found!");
        return;
    }

    selected.votes += 1;
    voter.hasVoted = true;

    localStorage.setItem("candidates", JSON.stringify(savedCandidates));
    localStorage.setItem("users", JSON.stringify(savedUsers));

    $scope.candidates = savedCandidates;
    $scope.currentUser = voter;

    alert("Your vote has been submitted successfully!");

};
});