/* =========================================================
   ULTIMATE LOVE WEBSITE
   SCRIPT.JS - PART 1
   Loader + Password + Website + Scroll
========================================================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const percent = document.getElementById("loadingPercent");

    let value = 0;

    const loading = setInterval(() => {

        value++;

        if (percent) {
            percent.innerHTML = value + "%";
        }

        if (value >= 100) {

            clearInterval(loading);

            setTimeout(() => {

                if (loader) {
                    loader.style.opacity = "0";
                    loader.style.pointerEvents = "none";

                    setTimeout(() => {
                        loader.style.display = "none";
                    }, 800);
                }

            }, 500);

        }

    }, 40);

});

/* =========================================================
   PASSWORD LOCK
========================================================= */

const unlockBtn = document.getElementById("unlockBtn");
const passwordInput = document.getElementById("password");
const error = document.getElementById("error");

const lockScreen = document.getElementById("lockScreen");
const website = document.getElementById("website");

function unlockWebsite() {

    const password = passwordInput.value.trim();

    if (password === "Mubeen") {

        lockScreen.style.opacity = "0";

        setTimeout(() => {

            lockScreen.style.display = "none";
            website.style.display = "block";

            document.body.style.overflowY = "auto";

            website.classList.add("fade-in");

        }, 700);

    } else {

        error.innerHTML = "❌ Wrong Password";

        passwordInput.style.border = "2px solid red";

        passwordInput.classList.add("shake");

        setTimeout(() => {

            passwordInput.classList.remove("shake");

            passwordInput.style.border = "";

            error.innerHTML = "";

        }, 1200);

    }

}

if (unlockBtn) {

    unlockBtn.addEventListener("click", unlockWebsite);

}

if (passwordInput) {

    passwordInput.addEventListener("keypress", function(e){

        if(e.key === "Enter"){

            unlockWebsite();

        }

    });

}

/* =========================================================
   HERO BUTTON
========================================================= */

const beginJourney = document.getElementById("beginJourney");

if(beginJourney){

    beginJourney.addEventListener("click",()=>{

        const nextSection=document.querySelector(".love-letter");

        if(nextSection){

            nextSection.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

}

/* =========================================================
   SCROLL REVEAL
========================================================= */

const reveals=document.querySelectorAll(".reveal");

window.addEventListener("scroll",()=>{

    reveals.forEach((box)=>{

        const top=box.getBoundingClientRect().top;

        if(top<window.innerHeight-120){

            box.classList.add("active");

        }

    });

});

/* =========================================================
   SHAKE ANIMATION
========================================================= */

const shakeStyle=document.createElement("style");

shakeStyle.innerHTML=`

.shake{

animation:shake .4s;

}

@keyframes shake{

0%{transform:translateX(0);}
25%{transform:translateX(-8px);}
50%{transform:translateX(8px);}
75%{transform:translateX(-8px);}
100%{transform:translateX(0);}

}

`;

document.head.appendChild(shakeStyle);
/* =========================================================
   SCRIPT.JS - PART 2
   Typing Effect + Quote Slider + Clock + Music + Gift
========================================================= */

/* ==========================
   Typing Effect
========================== */

const typingText = document.getElementById("typingText");

const message =
"Good Morning Mubeen ❤️  |  I'm Really Sorry 🥺  |  I Love You Forever ❤️";

let typeIndex = 0;

function typingEffect(){

    if(!typingText) return;

    if(typeIndex < message.length){

        typingText.innerHTML += message.charAt(typeIndex);

        typeIndex++;

        setTimeout(typingEffect,70);

    }

}

typingEffect();

/* ==========================
   Quote Slider
========================== */

const quotes=document.querySelectorAll(".quote");

let currentQuote=0;

function changeQuote(){

    if(quotes.length===0) return;

    quotes.forEach((q)=>{

        q.classList.remove("active");

    });

    currentQuote++;

    if(currentQuote>=quotes.length){

        currentQuote=0;

    }

    quotes[currentQuote].classList.add("active");

}

setInterval(changeQuote,4000);

/* ==========================
   Live Clock
========================== */

function updateClock(){

    const time=document.getElementById("time");

    const date=document.getElementById("date");

    if(!time || !date) return;

    const now=new Date();

    time.innerHTML=now.toLocaleTimeString();

    date.innerHTML=now.toDateString();

}

setInterval(updateClock,1000);

updateClock();

/* ==========================
   Music Button
========================== */

const music=document.getElementById("bgMusic");

const musicBtn=document.getElementById("musicBtn");

if(musicBtn && music){

    musicBtn.addEventListener("click",()=>{

        if(music.paused){

            music.play();

            musicBtn.innerHTML="🔊";

        }

        else{

            music.pause();

            musicBtn.innerHTML="🎵";

        }

    });

}

/* ==========================
   Gift Box
========================== */

const gift=document.getElementById("giftBox");

if(gift){

gift.addEventListener("click",()=>{

gift.classList.toggle("open");

createConfetti();

});

}

/* ==========================
   Surprise Button
========================== */

const surprise=document.getElementById("surpriseBtn");

if(surprise){

surprise.addEventListener("click",()=>{

alert("❤️ Thank You Mubeen ❤️\n\nGood Morning ☀️\nI'm Sorry 🥺\nI Love You Forever ❤️");

createFireworks();

});

}
/* =========================================================
   SCRIPT.JS - PART 3
   Hearts + Roses + Sparkles + Fireflies + Shooting Stars
========================================================= */

/* ==========================
   Floating Hearts
========================== */

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (18 + Math.random() * 25) + "px";
    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);

}

setInterval(createHeart, 500);

/* ==========================
   Rose Petals
========================== */

function createRose() {

    const rose = document.createElement("div");

    rose.className = "rose";
    rose.innerHTML = "🌹";

    rose.style.left = Math.random() * 100 + "vw";
    rose.style.fontSize = (18 + Math.random() * 20) + "px";
    rose.style.animationDuration = (6 + Math.random() * 4) + "s";

    document.body.appendChild(rose);

    setTimeout(() => {
        rose.remove();
    }, 10000);

}

setInterval(createRose, 1200);

/* ==========================
   Sparkles
========================== */

function createSpark() {

    const spark = document.createElement("div");

    spark.className = "spark";

    spark.style.left = Math.random() * window.innerWidth + "px";
    spark.style.top = Math.random() * window.innerHeight + "px";

    document.body.appendChild(spark);

    setTimeout(() => {
        spark.remove();
    }, 3000);

}

setInterval(createSpark, 180);

/* ==========================
   Fireflies
========================== */

function createFirefly() {

    const firefly = document.createElement("div");

    firefly.className = "firefly";

    firefly.style.left = Math.random() * 100 + "vw";
    firefly.style.top = Math.random() * 100 + "vh";

    document.body.appendChild(firefly);

    setTimeout(() => {
        firefly.remove();
    }, 8000);

}

setInterval(createFirefly, 1800);

/* ==========================
   Shooting Stars
========================== */

function createStar() {

    const star = document.createElement("div");

    star.className = "shooting-star";

    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.top = Math.random() * 250 + "px";

    document.body.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 2000);

}

setInterval(createStar, 7000);

/* ==========================
   Floating Bubbles
========================== */

function createBubble() {

    const bubble = document.createElement("div");

    bubble.className = "bubble";

    const size = 15 + Math.random() * 45;

    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    bubble.style.left = Math.random() * 100 + "vw";
    bubble.style.animationDuration = (8 + Math.random() * 5) + "s";

    document.body.appendChild(bubble);

    setTimeout(() => {
        bubble.remove();
    }, 12000);

}

setInterval(createBubble, 2000);
/* =========================================================
   SCRIPT.JS - PART 4
   Fireworks + Confetti + Cursor Glow + Scroll Top
========================================================= */

/* ==========================
   Fireworks
========================== */

function createFireworks() {

    for (let i = 0; i < 40; i++) {

        const firework = document.createElement("div");

        firework.className = "firework";

        firework.style.left = Math.random() * window.innerWidth + "px";
        firework.style.top = Math.random() * window.innerHeight + "px";

        firework.style.background =
            `hsl(${Math.random()*360},100%,60%)`;

        document.body.appendChild(firework);

        setTimeout(() => {
            firework.remove();
        }, 1800);

    }

}

/* ==========================
   Confetti
========================== */

function createConfetti() {

    for(let i=0;i<80;i++){

        const confetti=document.createElement("div");

        confetti.className="confetti";

        confetti.style.left=Math.random()*100+"vw";

        confetti.style.animationDuration=
        (3+Math.random()*4)+"s";

        confetti.style.background=
        `hsl(${Math.random()*360},100%,60%)`;

        document.body.appendChild(confetti);

        setTimeout(()=>{

            confetti.remove();

        },7000);

    }

}

/* ==========================
   Heart Explosion
========================== */

function heartBurst(){

    for(let i=0;i<25;i++){

        const heart=document.createElement("div");

        heart.className="heart-burst";

        heart.innerHTML="❤️";

        heart.style.left=(window.innerWidth/2)+"px";
        heart.style.top=(window.innerHeight/2)+"px";

        heart.style.transform=
        `translate(${Math.random()*300-150}px,
                   ${Math.random()*300-150}px)`;

        document.body.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },2000);

    }

}

/* ==========================
   Cursor Glow
========================== */

const cursor=document.getElementById("cursorGlow");

document.addEventListener("mousemove",(e)=>{

    if(cursor){

        cursor.style.left=e.clientX+"px";
        cursor.style.top=e.clientY+"px";

    }

});

/* ==========================
   Scroll To Top
========================== */

const scrollBtn=document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

    if(!scrollBtn) return;

    if(window.scrollY>500){

        scrollBtn.style.display="block";

    }

    else{

        scrollBtn.style.display="none";

    }

});

if(scrollBtn){

scrollBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}

/* ==========================
   Final Surprise
========================== */

const surpriseBtn=document.getElementById("surpriseBtn");

if(surpriseBtn){

surpriseBtn.addEventListener("click",()=>{

createFireworks();

createConfetti();

heartBurst();

setTimeout(()=>{

alert("❤️ Good Morning Mubeen ❤️\n\n🥺 I'm Really Sorry\n\n❤️ I Love You Forever ❤️");

},800);

});

}

/* ==========================
   Auto Fireworks Every 40s
========================== */

setInterval(()=>{

createFireworks();

},40000);
/* =========================================================
   SCRIPT.JS - PART 5 (FINAL)
   Theme + Music + Welcome + Performance
========================================================= */

/* ==========================
   Romantic Welcome
========================== */

setTimeout(() => {

    const welcome = document.createElement("div");

    welcome.innerHTML = `
        ❤️ Welcome Mubeen ❤️<br><br>
        Good Morning ☀️<br>
        I'm Sorry 🥺<br>
        I Love You Forever ❤️
    `;

    welcome.style.position = "fixed";
    welcome.style.top = "50%";
    welcome.style.left = "50%";
    welcome.style.transform = "translate(-50%,-50%)";
    welcome.style.padding = "30px";
    welcome.style.borderRadius = "25px";
    welcome.style.background = "rgba(255,255,255,.12)";
    welcome.style.backdropFilter = "blur(20px)";
    welcome.style.color = "#fff";
    welcome.style.fontSize = "22px";
    welcome.style.textAlign = "center";
    welcome.style.zIndex = "99999";
    welcome.style.boxShadow = "0 0 40px #ff4fa3";

    document.body.appendChild(welcome);

    setTimeout(() => {

        welcome.style.transition = "1s";
        welcome.style.opacity = "0";

        setTimeout(() => {

            welcome.remove();

        },1000);

    },5000);

},2500);

/* ==========================
   Auto Music
========================== */

window.addEventListener("click",()=>{

    const music=document.getElementById("bgMusic");

    if(music && music.paused){

        music.play().catch(()=>{});

    }

},{once:true});

/* ==========================
   Smooth Reveal
========================== */

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".fade-up").forEach(el=>{

observer.observe(el);

});

/* ==========================
   Random Heart Burst
========================== */

setInterval(()=>{

if(typeof heartBurst==="function"){

heartBurst();

}

},60000);

/* ==========================
   Auto Fireworks
========================== */

setInterval(()=>{

if(typeof createFireworks==="function"){

createFireworks();

}

},90000);

/* ==========================
   Performance Cleanup
========================== */

setInterval(()=>{

document.querySelectorAll(".heart,.rose,.spark,.bubble,.firefly,.shooting-star,.confetti,.firework,.heart-burst").forEach(el=>{

if(!document.body.contains(el)){

el.remove();

}

});

},10000);

/* ==========================
   Console Message
========================== */

console.clear();

console.log(`
❤️=====================================❤️

      GOOD MORNING MUBEEN ❤️

        I'M REALLY SORRY 🥺

       I LOVE YOU FOREVER ❤️

❤️=====================================❤️
`);

/* ==========================
   End
========================== */