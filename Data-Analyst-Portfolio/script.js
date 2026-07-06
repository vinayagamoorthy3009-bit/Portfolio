// ==========================
// Back To Top Button
// ==========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", ()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ==========================
// Typing Effect
// ==========================

const words=[

"Data Analyst",

"Power BI Developer",

"SQL Developer",

"Python Enthusiast"

];

let wordIndex=0;

let charIndex=0;

let currentWord="";

let isDeleting=false;

const typing=document.getElementById("typing");

function type(){

    currentWord=words[wordIndex];

    if(isDeleting){

        typing.textContent=currentWord.substring(0,charIndex--);

    }

    else{

        typing.textContent=currentWord.substring(0,charIndex++);

    }

    if(!isDeleting && charIndex===currentWord.length){

        isDeleting=true;

        setTimeout(type,1500);

        return;

    }

    if(isDeleting && charIndex===0){

        isDeleting=false;

        wordIndex=(wordIndex+1)%words.length;

    }

    setTimeout(type,isDeleting?50:120);

}

type();

// ==========================
// Fade Animation
// ==========================

const sections=document.querySelectorAll("section");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

sections.forEach(section=>{

section.classList.add("fade");

observer.observe(section);

});

// ==========================
// Dark Mode
// ==========================

const darkBtn=document.getElementById("darkModeBtn");

darkBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        darkBtn.textContent="☀️";

    }

    else{

        darkBtn.textContent="🌙";

    }

});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});