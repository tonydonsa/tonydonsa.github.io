"use strict";

/* TUTORIAL 9: Send an alert using JavaScript */
window.alert("Welcome to Forged Fuel Custom Meal Prep!");

/* TUTORIAL 9: Create a JavaScript function that keeps track of the current day and time */
function updateDateTime() {
    const now = new Date();
    const dateString = now.toLocaleDateString();
    const timeString = now.toLocaleTimeString();
    
    const dateTimeBox = document.getElementById("currentDateTime");
    if (dateTimeBox) {
        dateTimeBox.textContent = "Current Date & Time: " + dateString + " " + timeString;
        }
}

/* TUTORIAL 9: Call the current day and time function */
updateDateTime();

/* TUTORIAL 9: Delay one command or run a command at a specific interval */
setInterval(updateDateTime, 1000);

/* TUTORIAL 9: Convert between a number and a text */
let defaultMeals = 10;
let mealsAsText = defaultMeals.toString(); 
let textAsMeals = Number(mealsAsText);

/* TUTORIAL 9: Include a countdown function */
function updateCountdown() {
    const currentTime = new Date();
    const dueDate = new Date("December 13, 2026 23:59:00");
    const timeLeft = dueDate - currentTime;
    
    const countdownBox = document.getElementById("countdownDisplay");
    if(!countdownBox) return;
    
    if (timeLeft <= 0) {
        countdownBox.textContent = "Order deadline has passed!";
        return;
    }
    
    /* TUTORIAL 9: Use a Math method */
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
    const seconds = Math.floor((timeLeft / 1000) % 60);
    
    countdownBox.textContent =
        "Next Batch Order Cutoff: " +
        days + "d " + hours + "h " + minutes + "m " + seconds + "s";
    }
    
updateCountdown();
setInterval(updateCountdown, 1000);
