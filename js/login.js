app.controller("loginController", function($scope) {

    $scope.user = {};

    $scope.login = function() {

        if ($scope.loginForm.$invalid) {
            return;
        }

        var users = JSON.parse(
            localStorage.getItem("users")
        ) || [];

        var studentId = $scope.user.studentId.trim().toUpperCase();

        var email = $scope.user.email.trim().toLowerCase();

        var foundUser = users.find(function(user) {

            return user.studentId === studentId &&
                   user.email.toLowerCase() === email;

        });

        if (foundUser) {

            sessionStorage.setItem(
                "loggedInUser",
                foundUser.studentId
            );

            alert("Login Successful!");

            window.location.href = "voting.html";

        } else {

            alert("Invalid Student ID or Email!");

        }

    };

});