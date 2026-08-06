/*==================================================
                LOADER
==================================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
        loader.style.transition = "0.6s";

    }, 1500);

});


/*==================================================
                STICKY HEADER
==================================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});


/*==================================================
                MOBILE MENU
==================================================*/

const menuBtn = document.querySelector(".menu");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll("nav a");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("active");

    if(nav.classList.contains("active")){

        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    }else{

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

});


navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        nav.classList.remove("active");

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});


/*==================================================
            SMOOTH SCROLL
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(

            this.getAttribute("href")

        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/*==================================================
                TYPING EFFECT
==================================================*/

const typing = document.getElementById("typing");

const words = [

    "Virtual Assistant",

    "Customer Service Representative",

    "Collection Specialist"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

    const current = words[wordIndex];

    if(!deleting){

        typing.textContent = current.substring(0,charIndex++);

        if(charIndex > current.length){

            deleting = true;

            setTimeout(typeEffect,1500);

            return;

        }

    }else{

        typing.textContent = current.substring(0,charIndex--);

        if(charIndex < 0){

            deleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect,deleting ? 45 : 90);

}

typeEffect();
/*==================================================
                SCROLL REVEAL
==================================================*/

const revealElements = document.querySelectorAll(

    ".glass-card, .skill-card, .timeline-card, .resume-card, .contact-info, #contactForm"

);

const revealObserver = new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},

{

    threshold:0.15

}

);

revealElements.forEach(el=>{

    el.classList.add("hidden");

    revealObserver.observe(el);

});


/*==================================================
            ACTIVE NAVIGATION
==================================================*/

const sections = document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if(

            pageYOffset >= sectionTop &&

            pageYOffset < sectionTop + sectionHeight

        ){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(

            link.getAttribute("href") === "#" + current

        ){

            link.classList.add("active");

        }

    });

});


/*==================================================
                CURSOR GLOW
==================================================*/

const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    cursorGlow.style.left = e.clientX + "px";

    cursorGlow.style.top = e.clientY + "px";

});


/*==================================================
                FLOATING PARTICLES
==================================================*/

const particleContainer = document.getElementById("particles");

for(let i = 0; i < 80; i++){

    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.style.left =

        Math.random()*100 + "vw";

    particle.style.top =

        Math.random()*100 + "vh";

    particle.style.animationDuration =

        (5 + Math.random()*8) + "s";

    particle.style.animationDelay =

        Math.random()*5 + "s";

    particleContainer.appendChild(particle);

}


/*==================================================
                BACK TO TOP
==================================================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        backToTop.style.display = "flex";

        backToTop.style.justifyContent = "center";

        backToTop.style.alignItems = "center";

    }else{

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*==================================================
            HERO PARALLAX EFFECT
==================================================*/

const heroImage = document.querySelector(".hero-image");

document.addEventListener("mousemove",(e)=>{

    const x =

    (window.innerWidth / 2 - e.clientX) / 45;

    const y =

    (window.innerHeight / 2 - e.clientY) / 45;

    heroImage.style.transform =

    `translate(${x}px, ${y}px)`;

});


/*==================================================
            BUTTON HOVER GLOW
==================================================*/

const buttons = document.querySelectorAll(

".btn, .btn-outline"

);

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.boxShadow =

        "0 0 35px rgba(0,232,255,.45)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.boxShadow = "none";

    });

});
/*==================================================
                RESUME MODAL
==================================================*/

const resumeModal = document.getElementById("resumeModal");
const previewResume = document.getElementById("previewResume");
const closeModal = document.querySelector(".close-modal");

previewResume.addEventListener("click", () => {

    resumeModal.style.display = "flex";

    document.body.style.overflow = "hidden";

});

closeModal.addEventListener("click", () => {

    resumeModal.style.display = "none";

    document.body.style.overflow = "auto";

});

window.addEventListener("click", (e) => {

    if (e.target === resumeModal) {

        resumeModal.style.display = "none";

        document.body.style.overflow = "auto";

    }

});

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        resumeModal.style.display = "none";

        document.body.style.overflow = "auto";

    }

});


/*==================================================
                EMAIL JS
==================================================*/

// Replace with your own EmailJS Public Key
emailjs.init("YOUR_PUBLIC_KEY");

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    const params = {

        from_name: document.getElementById("name").value,

        from_email: document.getElementById("email").value,

        subject: document.getElementById("subject").value,

        message: document.getElementById("message").value

    };

    emailjs.send(

        "YOUR_SERVICE_ID",

        "YOUR_TEMPLATE_ID",

        params

    )

    .then(function(){

        alert("✅ Message sent successfully!");

        contactForm.reset();

    })

    .catch(function(error){

        console.error(error);

        alert("❌ Unable to send message.");

    });

});


/*==================================================
            MOBILE MENU (OUTSIDE CLICK)
==================================================*/

document.addEventListener("click",(e)=>{

    if(

        nav.classList.contains("active") &&

        !nav.contains(e.target) &&

        !menuBtn.contains(e.target)

    ){

        nav.classList.remove("active");

        menuBtn.innerHTML =

        '<i class="fa-solid fa-bars"></i>';

    }

});


/*==================================================
                HEADER SHADOW
==================================================*/

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        header.style.boxShadow =

        "0 15px 40px rgba(0,0,0,.35)";

    }

    else{

        header.style.boxShadow =

        "none";

    }

});


/*==================================================
            IMAGE HOVER EFFECT
==================================================*/

const avatar = document.querySelector(".avatar");

avatar.addEventListener("mouseenter",()=>{

    avatar.style.transition=".4s";

    avatar.style.transform="scale(1.05)";

});

avatar.addEventListener("mouseleave",()=>{

    avatar.style.transform="scale(1)";

});


/*==================================================
            PAGE LOADED ANIMATION
==================================================*/

window.addEventListener("load",()=>{

    document.body.style.opacity="1";

});


/*==================================================
            PERFORMANCE
==================================================*/

window.addEventListener("resize",()=>{

    if(window.innerWidth > 768){

        nav.classList.remove("active");

        menuBtn.innerHTML =

        '<i class="fa-solid fa-bars"></i>';

    }

});


console.log("Portfolio Loaded Successfully 🚀");