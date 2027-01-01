app.controller("adminController", function($scope) {
    if (sessionStorage.getItem("adminLoggedIn") !== "true") {

    window.location.replace("admin-login.html");

    return;

}

    $scope.users = JSON.parse(
        localStorage.getItem("users")
    ) || [];

    $scope.candidates = JSON.parse(
        localStorage.getItem("candidates")
    ) || [];

    $scope.totalStudents = $scope.users.length;

    $scope.totalVotes = 0;

    $scope.candidates.forEach(function(candidate) {
        $scope.totalVotes += Number(candidate.votes) || 0;
    });
    $scope.resetElection = function() {

    var confirmation = confirm(
        "Reset all votes? This cannot be undone."
    );

    if (!confirmation) {
        return;
    }

    var users = JSON.parse(
        localStorage.getItem("users")
    ) || [];

    var candidates = JSON.parse(
        localStorage.getItem("candidates")
    ) || [];

    candidates.forEach(function(candidate) {
        candidate.votes = 0;
    });

    users.forEach(function(user) {
        user.hasVoted = false;
    });

    localStorage.setItem(
        "candidates",
        JSON.stringify(candidates)
    );

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    $scope.users = users;
    $scope.candidates = candidates;
    $scope.totalStudents = users.length;
    $scope.totalVotes = 0;

    alert("Election Reset Successfully!");

};
$scope.adminLogout = function() {

    sessionStorage.removeItem("adminLoggedIn");

    window.location.replace("index.html");

};

});