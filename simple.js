let rock = document.getElementById("rock");;
let paper = document.getElementById("paper");
let scissors = document.getElementById("scissors");
let player_choice = document.getElementById("player_choice");
let computer_choice = document.getElementById("computer_choice");
let c_choice = ["rock", "paper", "scissors"];
let chance = 0;
rock.addEventListener("click", function () {
    let c_choice_random = c_choice[Math.floor(Math.random() * 3)];
    if (c_choice_random == "paper") {
        chance += 1
        document.getElementById(chance).style.backgroundColor = "blue";
        computer_choice.innerHTML = c_choice_random;
        player_choice.innerHTML = "rock";
        document.getElementById("result_text").innerHTML = "You lose this!";
    } else if (c_choice_random == "scissors") {
        chance += 1
        document.getElementById(chance).style.backgroundColor = "red";
        computer_choice.innerHTML = c_choice_random;
        player_choice.innerHTML = "rock";
        document.getElementById("result_text").innerHTML = "You win this!";
    } else {
        computer_choice.innerHTML = c_choice_random;
        player_choice.innerHTML = "rock";
        document.getElementById("result_text").innerHTML = "It's a tie!";
    }
    let redCount = 0;
    for (let i = 1; i <= 3; i++) {
        if (document.getElementById(i).style.backgroundColor === "red") {
            redCount++;
        }
    }

    // RESULT CHECK
    if (redCount >= 2) {
        document.getElementById("resetBtn").style.display = "block";
        document.getElementById("pc").style.display = "none";
        document.getElementById("cc").style.display = "none";
        document.getElementById("player_choice").style.display = "none";
        document.getElementById("computer_choice").style.display = "none";
        document.getElementById("result_text").innerHTML= "You win!";
    } else if (chance >= 3) {
        document.getElementById("resetBtn").style.display = "block";
        document.getElementById("pc").style.display = "none";
        document.getElementById("cc").style.display = "none";
        document.getElementById("player_choice").style.display = "none";
        document.getElementById("computer_choice").style.display = "none";
        document.getElementById("result_text").innerHTML= "You lose!";
    }
});
paper.addEventListener("click", function () {
    let c_choice_random = c_choice[Math.floor(Math.random() * 3)];
    if (c_choice_random == "scissors") {
        chance += 1
        document.getElementById(chance).style.backgroundColor = "blue";
        computer_choice.innerHTML = c_choice_random;
        player_choice.innerHTML = "paper";
        document.getElementById("result_text").innerHTML = "You lose this!";
    } else if (c_choice_random == "rock") {
        chance += 1
        document.getElementById(chance).style.backgroundColor = "red";
        computer_choice.innerHTML = c_choice_random;
        player_choice.innerHTML = "paper";
        document.getElementById("result_text").innerHTML = "You win this!";
    } else {
        computer_choice.innerHTML = c_choice_random;
        player_choice.innerHTML = "paper";
        document.getElementById("result_text").innerHTML = "It's a tie!";
    }
    let redCount = 0;
    for (let i = 1; i <= 3; i++) {
        if (document.getElementById(i).style.backgroundColor === "red") {
            redCount++;
        }
    }

    // RESULT CHECK
    if (redCount == 2) {
        document.getElementById("resetBtn").style.display = "block";
        document.getElementById("pc").style.display = "none";
        document.getElementById("cc").style.display = "none";
        document.getElementById("player_choice").style.display = "none";
        document.getElementById("computer_choice").style.display = "none";
        document.getElementById("result_text").innerHTML= "You win!";
    } else if (chance >= 3) {
        document.getElementById("resetBtn").style.display = "block";
        document.getElementById("pc").style.display = "none";
        document.getElementById("cc").style.display = "none";
        document.getElementById("player_choice").style.display = "none";
        document.getElementById("computer_choice").style.display = "none";
        document.getElementById("result_text").innerHTML= "You lose!";
    }
});
scissors.addEventListener("click", function () {
    let c_choice_random = c_choice[Math.floor(Math.random() * 3)];
    if (c_choice_random == "rock") {
        chance += 1
        document.getElementById(chance).style.backgroundColor = "blue";
        computer_choice.innerHTML = c_choice_random;
        player_choice.innerHTML = "scissors";
        document.getElementById("result_text").innerHTML = "You lose this!";
    } else if (c_choice_random == "paper") {
        chance += 1
        document.getElementById(chance).style.backgroundColor = "red";
        computer_choice.innerHTML = c_choice_random;
        player_choice.innerHTML = "scissors";
        document.getElementById("result_text").innerHTML = "You win this!";
    } else {
        computer_choice.innerHTML = c_choice_random;
        player_choice.innerHTML = "scisssors";
        document.getElementById("result_text").innerHTML = "It's a tie!";

    }
    let redCount = 0;
    for (let i = 1; i <= 3; i++) {
        if (document.getElementById(i).style.backgroundColor === "red") {
            redCount++;
        }
    }

    // RESULT CHECK
    if (redCount >= 2) {
        document.getElementById("resetBtn").style.display = "block";
        document.getElementById("pc").style.display = "none";
        document.getElementById("cc").style.display = "none";
        document.getElementById("player_choice").style.display = "none";
        document.getElementById("computer_choice").style.display = "none";
        document.getElementById("result_text").innerHTML= "You win!";
    } else if (chance >= 3) {
        document.getElementById("resetBtn").style.display = "block";
        document.getElementById("pc").style.display = "none";
        document.getElementById("cc").style.display = "none";
        document.getElementById("player_choice").style.display = "none";
        document.getElementById("computer_choice").style.display = "none";
        document.getElementById("result_text").innerHTML= "You lose!";
    }
})

let resetBtn = document.getElementById("resetBtn");
resetBtn.addEventListener("click", function () {
    document.getElementById("resetBtn").style.display = "none";
    document.getElementById("pc").style.display = "block";
    document.getElementById("cc").style.display = "block";
    document.getElementById("player_choice").style.display = "block";
    document.getElementById("computer_choice").style.display = "block";
    document.getElementById("result_text").style.display = "block";
    chance = 0;
    document.getElementById("1").style.backgroundColor = "black";
    document.getElementById("2").style.backgroundColor = "black";
    document.getElementById("3").style.backgroundColor = "black";
    computer_choice.innerHTML = "";
    player_choice.innerHTML = "";
    document.getElementById("result_text").innerHTML = "";

})