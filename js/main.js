/**
 * Devyra Group - Main JavaScript
 * Modern, Clean & Professional
 */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize page loader
  initPageLoader();

  // Initialize all modules
  initNavigation();
  initScrollEffects();
  initContactForm();
  initAnimations();
  initSmoothHover();
});

/**
 * Page loader functionality
 */
function initPageLoader() {
  const loader = document.getElementById("pageLoader");

  if (loader) {
    // Add loading class to body
    document.body.classList.add("loading");

    // Hide loader after page loads
    window.addEventListener("load", () => {
      setTimeout(() => {
        loader.classList.add("hidden");
        document.body.classList.remove("loading");
      }, 500);
    });

    // Fallback - hide loader after 3 seconds max
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.classList.remove("loading");
    }, 3000);
  }
}

/**
 * Navigation functionality
 */
function initNavigation() {
  const navbar = document.querySelector(".navbar");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-links a");

  // Mobile menu toggle
  if (navToggle) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active");
      navLinks.classList.toggle("active");
      document.body.style.overflow = navLinks.classList.contains("active")
        ? "hidden"
        : "";
    });
  }

  // Close mobile menu when clicking a link
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navToggle.classList.remove("active");
      navLinks.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  // Navbar scroll effect
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

/**
 * Scroll-triggered effects
 */
function initScrollEffects() {
  // Active nav link based on scroll position
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  function highlightNavLink() {
    const scrollPos = window.pageYOffset + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlightNavLink);
  highlightNavLink();
}

/**
 * Contact form handling
 */
function initContactForm() {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      // Basic validation
      const name = form.querySelector("#name").value.trim();
      const email = form.querySelector("#email").value.trim();
      const message = form.querySelector("#message").value.trim();

      if (!name || !email || !message) {
        showNotification("Please fill in all fields.", "error");
        return;
      }

      if (!isValidEmail(email)) {
        showNotification("Please enter a valid email address.", "error");
        return;
      }

      // Show loading state
      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;

      // Simulate form submission (replace with actual API call)
      try {
        await simulateFormSubmission({ name, email, message });
        showNotification(
          "Thank you for your message! We'll be in touch soon.",
          "success",
        );
        form.reset();
      } catch (error) {
        showNotification("Something went wrong. Please try again.", "error");
      } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    });
  }
}

/**
 * Validate email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Simulate form submission
 */
function simulateFormSubmission(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Form submitted:", data);
      resolve();
    }, 1500);
  });
}

/**
 * Show notification
 */
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existing = document.querySelector(".notification");
  if (existing) {
    existing.remove();
  }

  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.setAttribute("role", "alert");
  notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close" aria-label="Close notification">&times;</button>
    `;

  // Determine background color based on type
  const bgColor =
    type === "success"
      ? "linear-gradient(135deg, #059669 0%, #10b981 100%)"
      : type === "error"
        ? "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)"
        : "linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)";

  // Add styles
  Object.assign(notification.style, {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    padding: "16px 24px",
    background: bgColor,
    color: "white",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    zIndex: "9999",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
    animation: "slideIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
    fontWeight: "500",
    fontSize: "14px",
    maxWidth: "400px",
  });

  // Add animation keyframes
  if (!document.querySelector("#notification-styles")) {
    const style = document.createElement("style");
    style.id = "notification-styles";
    style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(120%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(120%); opacity: 0; }
            }
        `;
    document.head.appendChild(style);
  }

  // Close button functionality
  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.style.cssText =
    "background: rgba(255,255,255,0.2); border: none; color: white; font-size: 18px; cursor: pointer; padding: 4px 8px; line-height: 1; border-radius: 6px; transition: background 0.2s;";
  closeBtn.addEventListener("mouseenter", () => {
    closeBtn.style.background = "rgba(255,255,255,0.3)";
  });
  closeBtn.addEventListener("mouseleave", () => {
    closeBtn.style.background = "rgba(255,255,255,0.2)";
  });
  closeBtn.addEventListener("click", () => {
    notification.style.animation = "slideOut 0.3s ease forwards";
    setTimeout(() => notification.remove(), 300);
  });

  // Add to DOM
  document.body.appendChild(notification);

  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = "slideOut 0.3s ease forwards";
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

/**
 * Scroll-triggered animations
 */
function initAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: "-50px",
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Unobserve after animation to improve performance
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Add fade-in class to elements
  const animatedElements = document.querySelectorAll(
    ".section-header, .about-text, .about-stats, .approach-card, .ventures-message, .ventures-visual, .contact-info, .contact-form, .stat",
  );

  animatedElements.forEach((el) => {
    el.classList.add("fade-in");
    observer.observe(el);
  });

  // Staggered animation for approach cards
  const approachCards = document.querySelectorAll(".approach-card");
  approachCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.15}s`;
  });

  // Staggered animation for stats
  const stats = document.querySelectorAll(".stat");
  stats.forEach((stat, index) => {
    stat.style.transitionDelay = `${index * 0.1}s`;
  });
}

/**
 * Smooth hover effects for interactive elements
 */
function initSmoothHover() {
  // Add magnetic effect to buttons (subtle)
  const buttons = document.querySelectorAll(".btn-primary");

  buttons.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      btn.style.transform = `translateY(-2px) translate(${x * 0.1}px, ${y * 0.1}px)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  // Add tilt effect to cards
  const cards = document.querySelectorAll(".approach-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const tiltX = (y - 0.5) * 5;
      const tiltY = (x - 0.5) * -5;

      card.style.transform = `translateY(-6px) perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Utility: Throttle function
 */
function throttle(func, limit) {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}
