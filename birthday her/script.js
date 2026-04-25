// ======================================
// FIX YOUR CURRENT WEBSITE SAME TO SAME
// REPLACE FULL OLD script.js WITH THIS
// ======================================

// ---------- ELEMENTS ----------
const loader = document.getElementById("loader");
const lockScreen = document.getElementById("lockScreen");
const mainSite = document.getElementById("mainSite");
const passwordInput = document.getElementById("password");
const wrongText = document.getElementById("wrongText");
const typingText = document.getElementById("typingText");

const popup = document.getElementById("giftPopup");
const giftMainImage = document.getElementById("giftMainImage");

const bgMusic = document.getElementById("bgMusic");
const giftMusic = document.getElementById("giftMusic");
const musicBtn = document.getElementById("musicBtn");

// ======================================
// FAST LOADER
// ======================================
window.onload = function(){

setTimeout(()=>{

loader.style.opacity = "0";

setTimeout(()=>{
loader.style.display = "none";
},400);

},400);

};

// ======================================
// SHOW PASSWORD
// ======================================
function togglePass(){

passwordInput.type =
passwordInput.type === "password"
? "text"
: "password";

}

// ======================================
// UNLOCK WEBSITE
// ======================================
function unlockSite(){

const pass =
passwordInput.value.trim().toLowerCase();

if(pass === "dhana26"){

lockScreen.style.display = "none";
mainSite.classList.remove("hidden");

bgMusic.volume = 0.4;
bgMusic.play().catch(()=>{});

startTyping();
startCountdown();
autoSlider();

}else{

wrongText.innerHTML =
"❌ Wrong Password";

}

}

// Enter Key
document.addEventListener("keydown",function(e){

if(e.key === "Enter"){
unlockSite();
}

});

// ======================================
// SCROLL NEXT
// ======================================
function scrollNext(){

document.querySelector(".message")
.scrollIntoView({
behavior:"smooth"
});

}

// ======================================
// TYPE MESSAGE
// ======================================
function startTyping(){

if(!typingText) return;

const msg = `From 26 February, my life changed forever.

You are my happiness, my peace and my forever love.

Happy Birthday My Love ❤️

Forever Yours,
Nishikanta 💖`;

typingText.innerHTML = "";

let i = 0;

function type(){

if(i < msg.length){

typingText.innerHTML += msg.charAt(i);
i++;

setTimeout(type,35);

}

}

type();

}

// ======================================
// COUNTDOWN
// ======================================
function startCountdown(){

const box =
document.getElementById("countdown");

if(!box) return;

setInterval(()=>{

const target =
new Date("April 26, 2026 00:00:00")
.getTime();

const now =
new Date().getTime();

const gap = target - now;

if(gap <= 0){

box.innerHTML =
"🎉 Happy Birthday Itishree 💖";

return;

}

const d =
Math.floor(gap/(1000*60*60*24));

const h =
Math.floor((gap/(1000*60*60))%24);

const m =
Math.floor((gap/(1000*60))%60);

const s =
Math.floor((gap/1000)%60);

box.innerHTML =
`${d}d ${h}h ${m}m ${s}s`;

},1000);

}

// ======================================
// MEMORY SLIDER
// ======================================
const slides =
document.querySelector(".slides");

const allImages =
document.querySelectorAll(".slides img");

let index = 0;

function showSlide(){

if(slides){
slides.style.transform =
`translateX(-${index*100}%)`;
}

}

function nextSlide(){

index++;

if(index >= allImages.length){
index = 0;
}

showSlide();

}

function prevSlide(){

index--;

if(index < 0){
index = allImages.length - 1;
}

showSlide();

}

function autoSlider(){

setInterval(()=>{
nextSlide();
},3500);

}

// ======================================
// POPUP
// ======================================
function showGift(){

popup.classList.add("show");

giftMusic.currentTime = 0;
giftMusic.volume = 0.6;
giftMusic.play().catch(()=>{});

}

function closeGift(){

popup.classList.remove("show");

giftMusic.pause();

}

// ======================================
// NEXT GIFT PHOTO
// ======================================
const photos = [
"images/photo1.jpg",
"images/photo2.jpg",
"images/photo3.jpg",
"images/photo4.jpg",
"images/photo5.jpg",
"images/photo6.jpg"
];

let current = 0;

function nextGiftImage(){

current++;

if(current >= photos.length){
current = 0;
}

giftMainImage.style.opacity = "0";

setTimeout(()=>{

giftMainImage.src =
photos[current];

giftMainImage.style.opacity = "1";

},300);

}

// ======================================
// MUSIC BUTTON
// ======================================
let playing = true;

musicBtn.onclick = function(){

if(playing){

bgMusic.pause();
musicBtn.innerHTML = "🎵";
playing = false;

}else{

bgMusic.play().catch(()=>{});
musicBtn.innerHTML = "⏸";
playing = true;

}

};
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {

reveals.forEach(card => {

const top = card.getBoundingClientRect().top;

if(top < window.innerHeight - 100){
card.classList.add("show");
}

});

});
// ================= OPEN POPUP =================
function showGift(){
document.getElementById("giftPopup").style.display = "flex";
}

// ================= CLOSE POPUP =================
function closeGift(){
document.getElementById("giftPopup").style.display = "none";
}

// ================= CUT CAKE =================
function cutCake(){

const cake = document.querySelector(".cake-area");
const flame = document.querySelector(".cake-flame");

if(flame){
flame.innerHTML = "✨";
}

cake.style.transform = "scale(1.08)";
cake.style.transition = ".4s";

setTimeout(()=>{
cake.style.transform = "scale(1)";
},400);

alert("🎉 Happy Birthday Itishree 💖 Cake Cut Successfully!");
}
/* =====================================
ADD THIS AT BOTTOM OF script.js
Extra Floating Hearts (Hero only)
===================================== */

setInterval(()=>{

const hero = document.querySelector(".hero");
if(!hero) return;

const heart = document.createElement("span");

heart.innerHTML = "💕";
heart.style.position = "absolute";
heart.style.left = Math.random()*100 + "%";
heart.style.bottom = "0";
heart.style.fontSize = "24px";
heart.style.opacity = ".15";
heart.style.pointerEvents = "none";
heart.style.zIndex = "1";
heart.style.transition = "6s linear";

hero.appendChild(heart);

setTimeout(()=>{
heart.style.transform =
`translateY(-500px) rotate(360deg)`;
heart.style.opacity = "0";
},50);

setTimeout(()=>{
heart.remove();
},6000);

},2500);
/* =====================================
ADD THIS AT BOTTOM OF script.js
Falling Petals Extra Effect
===================================== */

setInterval(()=>{

const hero = document.querySelector(".hero");
if(!hero) return;

const petal = document.createElement("span");

petal.innerHTML = "🌸";
petal.style.position = "absolute";
petal.style.left = Math.random()*100 + "%";
petal.style.top = "-20px";
petal.style.fontSize = "24px";
petal.style.opacity = ".8";
petal.style.pointerEvents = "none";
petal.style.zIndex = "1";
petal.style.transition = "7s linear";

hero.appendChild(petal);

setTimeout(()=>{
petal.style.transform =
`translateY(110vh) rotate(360deg)`;
petal.style.opacity = "0";
},50);

setTimeout(()=>{
petal.remove();
},7000);

},1800);
/* =====================================
ADD THIS AT BOTTOM OF script.js
Floating Hearts + Sparkles in Hero
===================================== */

setInterval(()=>{

const hero = document.querySelector(".hero");
if(!hero) return;

/* HEART */
const heart = document.createElement("span");

const hearts = ["💖","💕","💗","❤️"];

heart.innerHTML =
hearts[Math.floor(Math.random()*hearts.length)];

heart.classList.add("hero-heart");

heart.style.left =
Math.random()*100 + "%";

heart.style.bottom = "0";

hero.appendChild(heart);

setTimeout(()=>{
heart.remove();
},7000);

},1200);


/* Sparkles */

setInterval(()=>{

const hero = document.querySelector(".hero");
if(!hero) return;

const star = document.createElement("span");

const stars = ["✨","⭐","💫"];

star.innerHTML =
stars[Math.floor(Math.random()*stars.length)];

star.classList.add("hero-star");

star.style.left =
Math.random()*100 + "%";

star.style.top =
Math.random()*80 + "%";

hero.appendChild(star);

setTimeout(()=>{
star.remove();
},4000);

},1800);
/* =====================================
REPLACE ONLY startTyping() FUNCTION
in script.js
===================================== */

function startTyping(){

if(!typingText) return;

const msg = `From 26 February, my life changed forever.

That day gave me the most precious person in my life — You.

Your smile gives me peace,
your voice gives me happiness,
your love gives me strength.

Every moment with you becomes
my favorite memory.

No matter where life takes us,
my heart will always choose you.

Happy Birthday My Love ❤️

Forever Yours,
Nishikanta 💖`;

typingText.innerHTML = "";

let i = 0;

function type(){

if(i < msg.length){

typingText.innerHTML += msg.charAt(i);
i++;

setTimeout(type,32);

}

}

type();

}/* =====================================
ADD THIS AT BOTTOM OF script.js
Memory Slider Premium Add-on
===================================== */

const memoryTexts = [
"Our Beautiful Memories 💖",
"The day I smiled because of you 📸",
"My favorite place is beside you ❤️",
"Every moment with you is special ✨",
"You make memories magical 💕"
];

function updateMemoryUI(){

const cap = document.getElementById("memoryCaption");
const bar = document.getElementById("memoryBar");

if(cap){
cap.innerHTML = memoryTexts[index % memoryTexts.length];
}

if(bar){
bar.style.width = ((index + 1) / allImages.length) * 100 + "%";
}

}

/* Hook existing slider buttons */
const oldNextSlide = nextSlide;
nextSlide = function(){
oldNextSlide();
updateMemoryUI();
};

const oldPrevSlide = prevSlide;
prevSlide = function(){
oldPrevSlide();
updateMemoryUI();
};

/* First load */
setTimeout(updateMemoryUI,300);

/* Falling petals */
setInterval(()=>{

const wrap = document.querySelector(".memory-petals");
if(!wrap) return;

const petal = document.createElement("span");
petal.classList.add("memory-petal");

const icons = ["🌸","💮","💖"];
petal.innerHTML = icons[Math.floor(Math.random()*icons.length)];

petal.style.left = Math.random()*100 + "%";

wrap.appendChild(petal);

setTimeout(()=>{
petal.remove();
},6000);

},1200);
/* =====================================
ADD THIS AT BOTTOM OF script.js
CUT CAKE + CONFETTI
===================================== */

function cutCake(){

const cake =
document.getElementById("partyCake");

const msg =
document.getElementById("cakeMessage");

cake.style.transform =
"scale(1.08) rotate(-2deg)";

setTimeout(()=>{
cake.style.transform =
"scale(1) rotate(0deg)";
},500);

msg.innerHTML =
"🎉 Cake Cut Successfully! Happy Birthday My Love 💖";

for(let i=0;i<18;i++){

const conf =
document.createElement("span");

conf.innerHTML = "✨";
conf.style.position = "fixed";
conf.style.left =
Math.random()*100 + "vw";

conf.style.top = "10%";
conf.style.fontSize = "26px";
conf.style.zIndex = "99999";
conf.style.transition = "4s linear";

document.body.appendChild(conf);

setTimeout(()=>{
conf.style.transform =
`translateY(90vh) rotate(360deg)`;
conf.style.opacity = "0";
},50);

setTimeout(()=>{
conf.remove();
},4000);

}

const giftMusic =
document.getElementById("giftMusic");

giftMusic.currentTime = 0;
giftMusic.play().catch(()=>{});

}
/* =====================================
ADD THIS AT BOTTOM OF script.js
HEART CAKE CUT
===================================== */

function cutCake(){

const cake =
document.getElementById("heartCake");

const msg =
document.getElementById("cakeMessage");

cake.style.transform =
"scale(1.05)";

setTimeout(()=>{
cake.style.transform = "scale(1)";
},400);

const left =
cake.querySelector(".left-half");

const right =
cake.querySelector(".right-half");

left.style.transform =
"translateX(-25px) rotate(-45deg)";

right.style.transform =
"translateX(25px) rotate(45deg)";

msg.innerHTML =
`Happy Birthday My Forever Love 💖
Thank you for making my world beautiful.`;

for(let i=0;i<20;i++){

const c =
document.createElement("span");

c.innerHTML = "✨";
c.style.position = "fixed";
c.style.left =
Math.random()*100 + "vw";

c.style.top = "10%";
c.style.fontSize = "26px";
c.style.zIndex = "99999";
c.style.transition = "4s linear";

document.body.appendChild(c);

setTimeout(()=>{
c.style.transform =
`translateY(90vh) rotate(360deg)`;
c.style.opacity = "0";
},50);

setTimeout(()=>{
c.remove();
},4000);

}

document.getElementById("giftMusic")
.play().catch(()=>{});

}/* =====================================
ADD THIS AT BOTTOM OF script.js
PREMIUM CAKE CUT
===================================== */

function cutCake(){

const cake =
document.getElementById("mainCake");

const msg =
document.getElementById("cakeMessage");

cake.style.transform =
"scale(1.06)";

setTimeout(()=>{
cake.style.transform = "scale(1)";
},500);

msg.innerHTML =
`Happy Birthday My Forever Love 💖
May your smile always shine,
your heart always stay happy,
and our love grow more beautiful every day.`;

for(let i=0;i<22;i++){

const conf =
document.createElement("span");

conf.innerHTML = "✨";
conf.style.position = "fixed";
conf.style.left =
Math.random()*100 + "vw";

conf.style.top = "8%";
conf.style.fontSize = "28px";
conf.style.zIndex = "99999";
conf.style.transition = "4s linear";

document.body.appendChild(conf);

setTimeout(()=>{
conf.style.transform =
`translateY(95vh) rotate(360deg)`;
conf.style.opacity = "0";
},50);

setTimeout(()=>{
conf.remove();
},4000);

}

document.getElementById("giftMusic")
.play().catch(()=>{});

}