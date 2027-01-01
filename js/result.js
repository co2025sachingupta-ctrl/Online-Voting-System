app.controller("resultController", function($scope, $timeout) {

    // Logout Function

    $scope.logout = function() {

        sessionStorage.removeItem("loggedInUser");

        window.location.replace("index.html");

    };

    // Get candidates from LocalStorage

    $scope.candidates = JSON.parse(
        localStorage.getItem("candidates")
    ) || [];

    // Calculate total votes

    $scope.totalVotes = 0;

    $scope.candidates.forEach(function(candidate) {

        candidate.votes = Number(candidate.votes) || 0;

        $scope.totalVotes += candidate.votes;

    });

    // Calculate percentage

    $scope.candidates.forEach(function(candidate) {

        if ($scope.totalVotes > 0) {

            candidate.percentage = (
                candidate.votes / $scope.totalVotes * 100
            ).toFixed(2);

        } else {

            candidate.percentage = "0.00";

        }

    });

    // Create charts

    $timeout(function() {

        // Candidate names

        var names = $scope.candidates.map(function(candidate) {

            return candidate.name;

        });

        // Candidate votes

        var votes = $scope.candidates.map(function(candidate) {

            return candidate.votes;

        });

        // Chart colors

        var colors = [
            "#2563EB",
            "#EF4444",
            "#16A34A"
        ];

        // Bar Chart

        new Chart(document.getElementById("barChart"), {

            type: "bar",

            data: {

                labels: names,

                datasets: [
                    {
                        label: "Total Votes",
                        data: votes,
                        backgroundColor: colors,
                        borderRadius: 8,
                        borderWidth: 1
                    }
                ]

            },

            options: {

                responsive: true,

                plugins: {

                    legend: {
                        display: false
                    }

                },

                scales: {

                    y: {

                        beginAtZero: true,

                        ticks: {
                            precision: 0
                        }

                    }

                }

            }

        });

        // Doughnut Chart

        new Chart(document.getElementById("doughnutChart"), {

            type: "doughnut",

            data: {

                labels: names,

                datasets: [
                    {
                        data: votes,
                        backgroundColor: colors,
                        borderWidth: 3,
                        hoverOffset: 10
                    }
                ]

            },

            options: {

                responsive: true,

                cutout: "65%",

                plugins: {

                    legend: {
                        display: true,
                        position: "bottom"
                    }

                }

            }

        });

    }, 0);
    $scope.maxVotes = 0;
    $scope.candidates.forEach(function(candidate){
        if(candidate.votes > $scope.maxVotes){
            $scope.maxVotes = candidate.votes;
        }
    });
    if ($scope.totalVotes > 0){
        $scope.leaders = $scope.candidates.filter(function(candidate){
            return candidate.votes === $scope.maxVotes;
        });
    }

});