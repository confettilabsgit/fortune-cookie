const fortunes = [
    "Your smile will brighten someone's day today. ✨",
    "Something wonderful is about to happen. 🌟",
    "You are exactly where you need to be. 🦋",
    "A small act of kindness will come back to you tenfold. 💫",
    "Your creativity will solve a problem you've been stuck on. 🎨",
    "Someone is thinking of you right now. 💭",
    "Good news is coming your way this week. 📬",
    "You will find what you're looking for in an unexpected place. 🔍",
    "Your patience will pay off beautifully. 🌸",
    "A door you thought was closed will open again. 🚪",
    "Trust your instincts—they're right. 🎯",
    "You're making more progress than you realize. 🌱",
    "Someone needs to hear what you have to say. 🗣️",
    "The best is yet to come. 🌅",
    "You deserve all the good things coming to you. 🎁",
    "Your energy is contagious—use it wisely. ⚡",
    "A pleasant surprise awaits you this month. 🎉",
    "You are stronger than you know. 💪",
    "Follow your curiosity—it knows the way. 🧭",
    "The universe is conspiring in your favor. 🌌",
    "You will laugh until your cheeks hurt soon. 😂",
    "A new friendship is on the horizon. 🤝",
    "Your kindness creates ripples you'll never see. 🌊",
    "Today is a good day to start something new. 🌟",
    "You are loved more than you realize. 💛",
    "Adventure is calling—answer it! 🏔️",
    "Your next big idea is closer than you think. 💡",
    "Someone will thank you for being yourself. 🙏",
    "The stars are aligning for you. ⭐",
    "You're about to learn something that changes everything. 📚"
];

const cookie = document.getElementById('cookie');
const fortunePaper = document.getElementById('fortunePaper');
const fortuneText = document.getElementById('fortuneText');
const newCookieBtn = document.getElementById('newCookieBtn');
const cookieContainer = document.getElementById('cookieContainer');

let isOpen = false;
let crumbs = [];

function createCrumbs() {
    // Create 6 crumbs
    for (let i = 1; i <= 6; i++) {
        const crumb = document.createElement('div');
        crumb.className = `crumb crumb${i}`;
        cookieContainer.appendChild(crumb);
        crumbs.push(crumb);
    }
}

function removeCrumbs() {
    crumbs.forEach(crumb => crumb.remove());
    crumbs = [];
}

cookieContainer.addEventListener('click', () => {
    if (isOpen) return;
    
    // Crack animation
    cookie.classList.add('cracked');
    
    setTimeout(() => {
        // Create crumbs before breaking
        createCrumbs();
        
        // Break animation
        cookie.classList.remove('cracked');
        cookie.classList.add('broken');
        
        // Show fortune after cookie breaks
        setTimeout(() => {
            const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
            fortuneText.textContent = randomFortune;
            fortunePaper.classList.add('show');
            newCookieBtn.style.display = 'block';
            isOpen = true;
            
            // Remove crumbs after animation
            setTimeout(removeCrumbs, 1000);
        }, 400);
    }, 500);
});

newCookieBtn.addEventListener('click', () => {
    // Reset everything
    cookie.classList.remove('broken');
    fortunePaper.classList.remove('show');
    newCookieBtn.style.display = 'none';
    fortuneText.textContent = '';
    isOpen = false;
    
    // Small delay for smooth transition
    setTimeout(() => {
        cookie.style.opacity = '1';
    }, 100);
});
