
function checkAnswer(answer) {
    let result = document.getElementById("result");

    if (answer === "HTML") {
        result.innerHTML = "Correct Answer! Well Done!";
        result.style.color = "green";
    } else {
        result.innerHTML = "Wrong Answer! Try Again.";
        result.style.color = "red";
    }
}
