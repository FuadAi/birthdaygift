const button = document.getElementById("startButton");

button.addEventListener("click", function () {
    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });
});

const reasons = [

    "Your smile makes every day brighter. ❤️",
    
    "You're so beautiful. 🌹",
    
    "You're incredibly cute. 🥺",
    
    "I love the way you laugh. 😂",
    
    "You always make me feel comfortable. 🌸",
    
    "You have the prettiest eyes. 👀✨",
    
    "Your kindness inspires me every day. 💛",
    
    "You always know how to cheer me up. ☀️",
    
    "I admire how strong you are. 💪",
    
    "Your little habits always make me smile. 🤍",
    
    "I love listening to your stories. 🎧",
    
    "You're adorable without even trying. 🐻",
    
    "You're smarter than you think. 🧠",
    
    "You make ordinary moments feel special. ✨",
    
    "Your voice is one of my favorite sounds. 🎵",
    
    "I love your sense of humor. 😆",
    
    "You always look beautiful, no matter what. 🌷",
    
    "I like the way you care about people. 💖",
    
    "Being with you feels like home. 🏡",
    
    "I admire your determination. 🌟",
    
    "You make me want to become a better person. 🌱",
    
    "I'm grateful that our paths crossed. 🍀",
    
    "You deserve all the happiness in the world. 🌎❤️",
    
    "Thank you for simply being yourself. 🤍",
    
    "And that's why you'll always be my favorite person. ❤️"
    
    ];
    
    let index = 0;
    
    const reasonText = document.getElementById("reasonText");
    const nextReason = document.getElementById("nextReason");
    
    nextReason.addEventListener("click", function(){
    
        index++;
    
        if(index >= reasons.length){
    
            index = 0;
    
        }
    
        reasonText.innerHTML = reasons[index];
    
    });

    const faders = document.querySelectorAll(".fade");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

faders.forEach(el=>observer.observe(el));

const envelope = document.getElementById("openLetter");
const finalLetter = document.getElementById("letterContent");

envelope.addEventListener("click", function(){

    finalLetter.classList.add("show");

    envelope.style.display = "none";

});

window.addEventListener("scroll", function(){

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width = progress + "%";

});

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click",()=>{

    if(!playing){

        music.play();

        musicBtn.innerHTML="⏸️";

    }

    else{

        music.pause();

        musicBtn.innerHTML="▶️";

    }

    playing=!playing;

});

const gift=document.getElementById("giftBox");

const cake=document.getElementById("cake");

gift.addEventListener("click",()=>{

document.getElementById("gift").style.display="none";

cake.style.display="flex";

});

// Make a Wish

const wishButton = document.getElementById("wishButton");

wishButton.addEventListener("click", () => {

    document.querySelector("#cake h2").innerHTML =
    "🎉 Happy Birthday! 🎉";
    
    document.querySelector(".cake").innerHTML =
    `<span class="celebrate">🎊❤️🎊</span>`;

    wishButton.innerHTML =
    "I Hope All Your Dreams Come True ❤️";
    
    wishButton.disabled = true;
    
    wishButton.style.cursor = "default";
});

const heart = document.getElementById("secretHeart");
const popup = document.getElementById("secretPopup");

let clickCount = 0;

heart.addEventListener("click",()=>{

    clickCount++;

    if(clickCount===3){

        popup.classList.add("show");

        clickCount=0;

    }

});

let isDragging=false;

heart.addEventListener("pointerdown",(e)=>{

    isDragging=true;

});

document.addEventListener("pointermove",(e)=>{

    if(!isDragging) return;

    heart.style.left=e.clientX-18+"px";

    heart.style.top=e.clientY-18+"px";

    heart.style.right="auto";

});

document.addEventListener("pointerup",()=>{

    isDragging=false;

});

document.addEventListener("click",(e)=>{

    if(
        popup.classList.contains("show") &&
        !popup.contains(e.target) &&
        e.target !== heart
    ){

        popup.classList.remove("show");

    }

});

window.addEventListener("load",()=>{

    setTimeout(()=>{

        document.getElementById("loader").classList.add("hide");

    },2000);

});

const dots = document.getElementById("loadingDots");

let count = 0;

setInterval(() => {

    count++;

    if (count > 3) {

        count = 0;

    }

    dots.textContent = ".".repeat(count);

}, 400);