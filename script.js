// ==========================================
// Typing Animation using Typed.js
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  const typed = new Typed(".text", {
    strings: ["CS Student", "Developer", "AI & ML Enthusiast", "Problem Solver"],
    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 1000,
    loop: true
  });
});

// ==========================================
// Mobile Hamburger Navbar Toggle
// ==========================================
const hamburger = document.getElementById('hamburger');
const navbar = document.getElementById('myLinks');
const navLinks = document.querySelectorAll('.navbar a');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navbar.classList.toggle('active');
});

// Close mobile navbar when link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navbar.classList.remove('active');
  });
});

// Close mobile menu when clicking outside of navbar & hamburger
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && !hamburger.contains(e.target)) {
    hamburger.classList.remove('active');
    navbar.classList.remove('active');
  }
});

// ==========================================
// Scroll Monitoring (Active Link & Top Button)
// ==========================================
const sections = document.querySelectorAll('section[id]');
const toTop = document.querySelector(".top");

function checkScroll() {
  const scrollY = window.scrollY;

  // Toggle "Scroll to Top" button visibility
  if (scrollY > 200) {
    toTop.classList.add("active");
  } else {
    toTop.classList.remove("active");
  }

  // Highlight active section nav link
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.navbar a[href="#${sectionId}"]`);

    if (navLink) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => link.classList.remove('active'));
        navLink.classList.add('active');
      }
    }
  });
}

window.addEventListener("scroll", checkScroll);
window.addEventListener("load", checkScroll);

// ==========================================
// Contact Form Submission Handling
// ==========================================
const form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const message = document.getElementById('form-message').value;
    
    console.log('Form details submitted:', { name, email, message });
    alert('Thank you for reaching out, ' + name + '! I will get back to you shortly.');
    form.reset();
  });
}
