// Get DOM elements
const flipCoinBtn = document.getElementById("flipCoinBtn");
const resetBtn = document.getElementById("resetBtn");
const coin = document.getElementById("coin");
const headsDisplay = document.getElementById("heads");
const tailsDisplay = document.getElementById("tails");

// Initialize variables
let headsPoints = 0;
let tailsPoints = 0;
let extraRotation = 0; 

flipCoinBtn.onclick = function() {
    let random = Math.floor(Math.random() * 360);
    extraRotation += 360; 

    if(random < 180) {
        coin.style.transform = `rotateX(${180 + extraRotation}deg)`;
        tailsPoints++;
    } else {
        coin.style.transform = `rotateX(${360 + extraRotation}deg)`;
        headsPoints++;
    }

    headsDisplay.textContent = `Heads: ${headsPoints}`;
    tailsDisplay.textContent = `Tails: ${tailsPoints}`;
}

resetBtn.onclick = function() {
    headsPoints = 0;
    tailsPoints = 0;
    extraRotation = 0; 
    headsDisplay.textContent = `Heads: 0`;
    tailsDisplay.textContent = `Tails: 0`;
    coin.style.transform = 'rotateX(0deg)'; 
}