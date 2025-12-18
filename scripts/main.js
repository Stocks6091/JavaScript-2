document.querySelector("#bt1").addEventListener("click",function(){
    document.getElementById("title").textContent="Hi Keitumetse";
    document.getElementById("title").style.fontSize= "30px" ;
})

document.querySelector("#bt2").addEventListener("click",function(){
    document.querySelector("body").style.backgroundColor="beige";
})
const toggleBtn = document.getElementById("bt3");
const text = document.getElementById("info");

toggleBtn.addEventListener('click', function() {
    if (text.style.display === 'none') {
        text.style.display = 'block';
        toggleBtn.textContent = 'Hide Text';
    } else {
        text.style.display = 'none';
        toggleBtn.textContent = 'Show Text';
    }
});
document.querySelector("#bt4").addEventListener("click",function(){
    document.getElementById("h11").style.color="blue";
     document.getElementById("h12").style.color="red";
})
let count = 0;
const counter = document.getElementById("count");

document.getElementById("bt5").addEventListener('click', function() {
    count++;
    counter.textContent = count;
});

document.getElementById("bt6").addEventListener('click', function() {
    count--;
    counter.textContent = count;
});

// Get all elements
const question = document.getElementById('question');
const bt7 = document.getElementById('bt7');
const bt8 = document.getElementById('bt8');
const bt9 = document.getElementById('bt9');
const scoreDisplay = document.getElementById('score');

// Quiz variables
let score = 0;
const correctAnswer = "Paris";

// Function to check answer and update score
function checkAnswer(selectedButton, selectedAnswer) {
    // Reset all button colors first
    bt7.style.backgroundColor = "";
    bt8.style.backgroundColor = "";
    bt9.style.backgroundColor = "";
    bt7.style.color = "";
    bt8.style.color = "";
    bt9.style.color = "";
    
    // Check if answer is correct
    if (selectedAnswer === correctAnswer) {
        score++;
        selectedButton.style.backgroundColor = "#4CAF50";
        selectedButton.style.color = "white";
    } else {
        score--;
        selectedButton.style.backgroundColor = "#f44336";
        selectedButton.style.color = "white";
        
        // Also highlight the correct answer
        if (bt7.textContent === correctAnswer) {
            bt7.style.backgroundColor = "#4CAF50";
            bt7.style.color = "white";
        }
        if (bt8.textContent === correctAnswer) {
            bt8.style.backgroundColor = "#4CAF50";
            bt8.style.color = "white";
        }
        if (bt9.textContent === correctAnswer) {
            bt9.style.backgroundColor = "#4CAF50";
            bt9.style.color = "white";
        }
    }
    
    // Update score display
    scoreDisplay.textContent = score;
    
    // Add animation to score
    scoreDisplay.style.fontSize = "28px";
    setTimeout(() => {
        scoreDisplay.style.fontSize = "24px";
    }, 200);
}

// Add click events to buttons
bt7.onclick = function() {
    checkAnswer(bt7, bt7.textContent);
};

bt8.onclick = function() {
    checkAnswer(bt8, bt8.textContent);
};

bt9.onclick = function() {
    checkAnswer(bt9, bt9.textContent);
};

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    if (event.key === '1') {
        checkAnswer(bt7, bt7.textContent);
    }
    if (event.key === '2') {
        checkAnswer(bt8, bt8.textContent);
    }
    if (event.key === '3') {
        checkAnswer(bt9, bt9.textContent);
    }
    if (event.key === '0') {
        score = 0;
        scoreDisplay.textContent = score;
        bt7.style.backgroundColor = "";
        bt8.style.backgroundColor = "";
        bt9.style.backgroundColor = "";
        bt7.style.color = "";
        bt8.style.color = "";
        bt9.style.color = "";
    }
});

