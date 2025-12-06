// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((n) =>
  n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  })
);

// Navbar background change on scroll
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  } else {
    navbar.style.backgroundColor = "white";
    navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
  }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70,
        behavior: "smooth",
      });
    }
  });
});

// Form submission handling
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Simple validation
    if (!name || !email || !subject || !message) {
      alert("Please fill in all fields");
      return;
    }

    // In a real application, you would send this data to a server
    // For this example, we'll just show a success message
    alert("Thank you for your message! I will get back to you soon.");
    this.reset();
  });
}

// Animation on scroll
function animateOnScroll() {
  const elements = document.querySelectorAll(
    ".skill-category, .project-card, .education-item, .cert-item"
  );

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }
  });
}

// Set initial state for animation
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(
    ".skill-category, .project-card, .education-item, .cert-item"
  );

  elements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(20px)";
    element.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  });

  // Trigger animation on load for elements in view
  setTimeout(animateOnScroll, 100);
});

// Add scroll event listener for animation
window.addEventListener("scroll", animateOnScroll);

// Skills progress animation (optional enhancement)
function animateSkills() {
  const skillsSection = document.getElementById("skills");
  const skillBars = document.querySelectorAll(".skill-level");

  const skillsSectionTop = skillsSection.getBoundingClientRect().top;
  const skillsSectionVisible = 150;

  if (skillsSectionTop < window.innerHeight - skillsSectionVisible) {
    skillBars.forEach((bar) => {
      const level = bar.getAttribute("data-level");
      bar.style.width = level + "%";
    });
  }
}

// Add this if you decide to implement skill bars in the future
window.addEventListener("scroll", animateSkills);

// Current year for footer copyright
document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.querySelector(".footer p");
  if (yearElement) {
    const currentYear = new Date().getFullYear();
    yearElement.innerHTML = yearElement.innerHTML.replace("2023", currentYear);
  }
});
