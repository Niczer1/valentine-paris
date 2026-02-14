// Get elements
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionPage = document.getElementById('question-page');
const parisPage = document.getElementById('paris-page');

// Counter for "No" button clicks
let noClickCount = 0;

// Yes button - Goes to Paris page
yesBtn.addEventListener('click', function() {
    questionPage.classList.remove('active');
    parisPage.classList.add('active');
});

// No button - Makes it harder to click
noBtn.addEventListener('click', function(e) {
    e.preventDefault();
    noClickCount++;

    // Make the button move around randomly
    moveNoButton();
});

// Also trigger on hover for extra difficulty
noBtn.addEventListener('mouseenter', function() {
    if (noClickCount > 0) {
        moveNoButton();
    }
});

// Function to randomly move the No button
function moveNoButton() {
    const buttons = document.querySelector('.buttons');
    const maxX = window.innerWidth - noBtn.offsetWidth - 40;
    const maxY = window.innerHeight - noBtn.offsetHeight - 100;

    // Random position
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // Make button absolutely positioned and move it
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.transition = 'all 0.3s ease';

    // Optional: Make it smaller each time
    const currentSize = 1 - (noClickCount * 0.1);
    if (currentSize > 0.3) {
        noBtn.style.transform = `scale(${currentSize})`;
    }

    // Optional: Change text to discourage clicking
    const noMessages = [
        "No",
        "Really? 🥺",
        "Are you sure? 😢",
        "Think about it... 💔",
        "Come on... 🙏",
        "Please? 😭"
    ];

    if (noClickCount < noMessages.length) {
        noBtn.textContent = noMessages[noClickCount];
    }
}

// Add touch support for mobile
noBtn.addEventListener('touchstart', function(e) {
    e.preventDefault();
    noClickCount++;
    moveNoButton();
});

// Make checklist items interactive with animation
const checkboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const item = this.closest('.checklist-item');
        if (this.checked) {
            item.style.animation = 'checkAnimation 0.5s ease';
        } else {
            item.style.animation = 'none';
        }
    });
});

// Add check animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes checkAnimation {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); background: rgba(255, 107, 157, 0.2); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Arrow down smooth scroll to checklist
const arrowDown = document.getElementById('arrow-down');
const checklistSection = document.getElementById('checklist-section');

if (arrowDown && checklistSection) {
    arrowDown.addEventListener('click', function() {
        checklistSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}
