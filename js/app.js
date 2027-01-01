var app = angular.module('votingApp',[]);

app.controller('mainController', function($scope){
    // $scope.message = "Welcome to the Voting App!";

    $scope.features=[{
         icon: "🗳️",
         title: "East voting",
         description:"Cast your vote in just a few clicks."
        },
        {
            icon:"👤",
            title:"One Student , One Vote",
            description:"Each Student Can Bote Only Once."

        },
        {
            icon:"📊",
            title:"Live Results",
      description: "View election results instantly."
    },
    {
        icon: "📝",
        title: "Easy Registration",
        description: "Register using your student ID."
    }
];
$scope.steps =[
    {
        title:"Register",
        description:"Create Your account using your student ID."
    },
    {
        title:"Login",
        description:"Sign in with your credentials."
    },
    {
        title:"Cast Your Vote",
        description:"Choose your perferred cendidate."
    },
    {
        title:"view Results",
        description:"Check the election results"
    }
];
$scope.showRules = false;
$scope.toggleRules = function(){
    $scope.showRules= !$scope.showRules;
};
});