app.controller("registerController", function($scope){
    $scope.user = {};

    $scope.register = function(){
        if($scope.user.password !==$scope.user.confirmPassword){
            alert("Password do not match");
            return;
        }
        alert("form validation successful!");
    };
    $scope.register = function() {

    if ($scope.registerForm.$invalid) {
        return;
    }

    if ($scope.user.password !== $scope.user.confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    var users = JSON.parse(localStorage.getItem("users")) || [];
    if (!$scope.user.studentId || !$scope.user.studentId.trim()) {
    alert("Please enter Student ID!");
    return;
}

    var studentId = $scope.user.studentId.trim().toUpperCase();

    var alreadyExists = users.some(function(user) {
        return user.studentId === studentId;
    });

    if (alreadyExists) {
        alert("Student ID already registered!");
        return;
    }

    var newUser = {
        name: $scope.user.name,
        email: $scope.user.email,
        studentId: studentId,
        hasVoted: false
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    $scope.user = {};
    $scope.registerForm.$setPristine();
    $scope.registerForm.$setUntouched();

};
});