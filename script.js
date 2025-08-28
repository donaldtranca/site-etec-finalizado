// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
  // Slider functionality
  let currentSlideIndex = 0
  const slides = document.querySelectorAll(".slide")
  const dots = document.querySelectorAll(".dot")

  function showSlide(index) {
    // Hide all slides
    slides.forEach((slide) => slide.classList.remove("active"))
    dots.forEach((dot) => dot.classList.remove("active"))

    // Show current slide
    if (slides[index] && dots[index]) {
      slides[index].classList.add("active")
      dots[index].classList.add("active")
    }
  }

  function changeSlide(direction) {
    currentSlideIndex += direction

    if (currentSlideIndex >= slides.length) {
      currentSlideIndex = 0
    } else if (currentSlideIndex < 0) {
      currentSlideIndex = slides.length - 1
    }

    showSlide(currentSlideIndex)
  }

  function currentSlide(index) {
    currentSlideIndex = index - 1
    showSlide(currentSlideIndex)
  }

  // Make functions global for onclick handlers
  window.changeSlide = changeSlide
  window.currentSlide = currentSlide

  // Auto-play slider
  setInterval(() => {
    changeSlide(1)
  }, 6000)

  // Mobile menu toggle
  const hamburger = document.querySelector(".hamburger")
  const navMenu = document.querySelector(".nav-menu")

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active")
      navMenu.classList.toggle("active")
    })

    // Close mobile menu when clicking on a link
    document.querySelectorAll(".nav-menu a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active")
        navMenu.classList.remove("active")
      })
    })
  }

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        const offsetTop = target.offsetTop - 70 // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
      }
    })
  })

  // Add scroll effect to navbar
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar")
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.style.background = "rgba(255, 255, 255, 0.95)"
        navbar.style.backdropFilter = "blur(10px)"
      } else {
        navbar.style.background = "#fff"
        navbar.style.backdropFilter = "none"
      }
    }
  })

  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for animation
  document.querySelectorAll(".course-card, .feature, .stat, .path").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
})
