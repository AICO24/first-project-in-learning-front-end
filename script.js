const myButton = document.getElementById('myButton');
const homeButton = document.getElementById('homeButton');

if (myButton) {
    myButton.addEventListener("click", function() {
        window.location.href = "motivated.html";
    });
}

if (homeButton) {  
    homeButton.addEventListener("click", function() {
        window.location.href = "home.html";
    });
}

const quoteBox = document.getElementById('quote-box');
const nextbtn = document.getElementById('nextBtn');

if (quoteBox && nextBtn) {
    const quotes = [
        "Every expert programmer was once a beginner.",
        "Bugs are proof that you are learning.",
        "One line of code today is progress.",
        "Errors are lessons in disguise.",
        "Keep coding. You're getting better."
    ];

    let currentQuoteIndex = 0;
    quoteBox.textContent = quotes[currentQuoteIndex]; 

    nextBtn.addEventListener("click", function() {
        currentQuoteIndex++;
        if (currentQuoteIndex >= quotes.length) {
            currentQuoteIndex = 0; 
        }
        quoteBox.textContent = quotes[currentQuoteIndex];
    });
}