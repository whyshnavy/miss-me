const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionText = document.getElementById('question');
const mainImage = document.getElementById('header-img');
const btnGroup = document.getElementById('btn-group');

let stage = 1;

// The "Yes" button escapes ONLY in Stage 1
yesBtn.addEventListener('mouseover', () => {
    if (stage === 1) {
        const x = (Math.random() - 0.5) * 300;
        const y = (Math.random() - 0.5) * 300;
        yesBtn.style.transform = `translate(${x}px, ${y}px)`;
    }
});

// Handling the "No" button clicks
noBtn.addEventListener('click', () => {
    if (stage === 1) {
        // First "No" click -> Angry stage
        questionText.innerText = "how dare you ? you got no option but to miss me 😤";
        mainImage.src = "angry.gif"; 
        yesBtn.style.transform = "translate(0, 0)";
        yesBtn.innerText = "ofcourse sweetheart i miss you so muchh 🧡";
        noBtn.style.display = "none"; 
        stage = 2;
    } else if (stage === 3) {
        // The "no, fuck you" click -> Updated to lips.gif
        questionText.innerText = "shaadi ke baad 😉, now drink water if you miss me for real";
        mainImage.src = "lips.gif"; 
        btnGroup.style.display = "none";
    }
});

// Handling the "Yes" (or progress) button clicks
yesBtn.addEventListener('click', () => {
    if (stage === 2) {
        // After clicking "ofcourse sweetheart..." -> Cheek Kiss stage
        questionText.innerText = "hehe i know, i am missable but to prove it do you know what do you have to do ?";
        mainImage.src = "cheek.gif";
        yesBtn.innerText = "yes jaan, tell me";
        noBtn.innerText = "no, fuck you";
        noBtn.style.display = "inline-block"; 
        stage = 3;
    } else if (stage === 3) {
        // The final "yes jaan, tell me" click -> Lips Kiss stage
        questionText.innerText = "drink water, kirtuuuu";
        mainImage.src = "lips.gif";
        btnGroup.style.display = "none";
    }
});