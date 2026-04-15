var app = angular.module("quizApp", []);

app.controller("quizController", function($scope, $interval) {

    $scope.currentQuestion = 0;
    $scope.quizEnd = false;
    $scope.timeLeft = 10;
    $scope.score = 0;

    $scope.userAnswers = [];

    // QUESTIONS
    $scope.questions = [
        {
            question: "What does HTML stand for?",
            options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language"],
            answer: "Hyper Text Markup Language"
        },
        {
            question: "Which tag is used for images?",
            options: ["<img>", "<image>", "<src>"],
            answer: "<img>"
        },
        {
            question: "Which is a CSS property?",
            options: ["color", "function", "loop"],
            answer: "color"
        }
    ];

    // TIMER
    var timer = $interval(function () {

        $scope.timeLeft--;

        if ($scope.timeLeft === 0) {
            next();
        }

    }, 1000);

    // NEXT LOGIC
    function next() {

        if ($scope.currentQuestion < $scope.questions.length - 1) {

            $scope.currentQuestion++;
            $scope.timeLeft = 10;

        } else {
            $scope.finishQuiz();
        }
    }

    // NEXT BUTTON
    $scope.nextQuestion = function () {
        next();
    };

    // PREVIOUS BUTTON
    $scope.prevQuestion = function () {

        if ($scope.currentQuestion > 0) {

            $scope.currentQuestion--;
            $scope.timeLeft = 10;
        }
    };

    // FINISH QUIZ
    $scope.finishQuiz = function () {

        $scope.quizEnd = true;
        $scope.score = 0;

        for (let i = 0; i < $scope.questions.length; i++) {

            let userAns = ($scope.userAnswers[i] || "").toString().trim();
            let correctAns = ($scope.questions[i].answer || "").toString().trim();

            if (userAns === correctAns) {
                $scope.score++;
            }
        }

        $interval.cancel(timer);
    };

    // RESTART
    $scope.restartQuiz = function () {

        $scope.currentQuestion = 0;
        $scope.quizEnd = false;
        $scope.userAnswers = [];
        $scope.score = 0;
        $scope.timeLeft = 10;

        $interval.cancel(timer);

        timer = $interval(function () {

            $scope.timeLeft--;

            if ($scope.timeLeft === 0) {
                next();
            }

        }, 1000);
    };

});