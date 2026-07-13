const words = [
    "Lecturer",
    "Researcher",
    "Academic Leader",
    "Logistics Consultant"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {
        typingElement.textContent = currentWord.substring(0, charIndex++);
    } else {
        typingElement.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = deleting ? 70 : 120;

    if (!deleting && charIndex === currentWord.length + 1) {
        deleting = true;
        speed = 1800;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

/*=========================
    Navbar Scroll
=========================*/

const header = document.querySelector(".header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 40){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});

/*==============================
        COUNTERS
===============================*/

const counters = document.querySelectorAll(".counter");

const speed = 200;

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;

            const updateCounter = () => {

                const target = +counter.getAttribute("data-target");

                const count = +counter.innerText;

                const increment = Math.ceil(target / speed * 10);

                if(count < target){

                    counter.innerText = count + increment;

                    setTimeout(updateCounter,20);

                }else{

                    counter.innerText = target;

                }

            };

            updateCounter();

            observer.unobserve(counter);

        }

    });

});

counters.forEach(counter => observer.observe(counter));

/*==============================
    SCROLL REVEAL
===============================*/


const revealElements = document.querySelectorAll(".reveal");


const revealObserver = new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("active");


entry.target.classList.add("active");


}


});


},
{

threshold:0.15

});


revealElements.forEach(element=>{

revealObserver.observe(element);

});

/*==============================
    BACK TO TOP
==============================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

backToTop.classList.add("show");

}else{

backToTop.classList.remove("show");

}

});

backToTop.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

/*==============================
      ACTIVE NAVIGATION
==============================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.offsetHeight;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

/*==============================
      SCROLL PROGRESS
==============================*/

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll",()=>{

const totalHeight=document.documentElement.scrollHeight-window.innerHeight;

const progress=(window.scrollY/totalHeight)*100;

progressBar.style.width=progress+"%";

});

/*==============================
        PRELOADER
==============================*/

window.addEventListener("load",()=>{

const preloader=document.getElementById("preloader");

preloader.style.opacity="0";

setTimeout(()=>{

preloader.style.display="none";

},500);

});

emailjs.init({

publicKey:"6-WzzO1uNVRQ6OpPd"

});

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(

        "service_670lu7m",

        "template_r6gjee9",

        this

    )

    .then(() => {

        alert("Message sent successfully!");

        form.reset();

    })

    .catch((error) => {

        alert("Unable to send message.");

        console.error(error);

    });

});

// Wait until the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Toggle the mobile menu open/closed
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close the menu when any nav link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
});