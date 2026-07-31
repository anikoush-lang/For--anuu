// ===== LOADER =====
window.onload = () => {
    setTimeout(() => {
        const loader = document.getElementById("loader");
        if(loader){
            loader.style.opacity = "0";
            setTimeout(() => loader.style.display = "none", 800);
        }
    }, 2000);

    updateTimer();
    setInterval(updateTimer, 1000);
};

// ===== START BUTTON =====
function startJourney(){
    document.getElementById("story").scrollIntoView({
        behavior:"smooth"
    });
}

// ===== LOVE TIMER =====
function updateTimer(){

    const startDate = new Date("December 27, 2024 00:00:00");

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000*60*60*24));

    const hours = Math.floor(
        (diff % (1000*60*60*24)) /
        (1000*60*60)
    );

    const minutes = Math.floor(
        (diff % (1000*60*60)) /
        (1000*60)
    );

    const seconds = Math.floor(
        (diff % (1000*60)) /
        1000
    );

    const timer=document.getElementById("loveTimer");

    if(timer){
        timer.innerHTML=
        `
        ❤️ ${days} Days <br>
        🕒 ${hours} Hours <br>
        ⏰ ${minutes} Minutes <br>
        💖 ${seconds} Seconds
        `;
    }

}

// ===== SECRET HEART =====

let clicks = 0;

const heart = document.getElementById("heart");

if(heart){

heart.addEventListener("click",()=>{

clicks++;

if(clicks>=7){

document.getElementById("secret").style.display="block";

heart.innerHTML="💖";

}

});

}

// ===== FLOATING HEARTS =====

setInterval(()=>{

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.classList.add("floating-heart");

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*30)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

},800);