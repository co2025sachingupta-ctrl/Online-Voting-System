app.controller("adminLoginController", function($scope) {

    $scope.admin = {};

    $scope.adminLogin = function() {

        if ($scope.admin.username === "admin" &&
            $scope.admin.password === "VoteHub@123") {

            sessionStorage.setItem("adminLoggedIn", "true");

            window.location.replace("admin.html");

        } else {

            alert("Invalid Admin Username or Password!");

        }

    };

});