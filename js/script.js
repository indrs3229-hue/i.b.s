/* ==========================================================================
   INDRA SINGH BHATI - 50X PORTFOLIO INTERACTIVITY & WHATSAPP ENGINE
   ========================================================================== */

/**
 * CENTRALIZED MEDIA & WHATSAPP CONFIGURATION
 * Easily replace demo URLs with your original photos/videos anytime.
 */
const PORTFOLIO_CONFIG = {
  whatsappNumber: "9191664885866", // International format (91 + 10-digit mobile)
  displayPhone: "+91 91664885866",
  artistName: "INDRA SINGH BHATI"
};

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. PREMIUM PRELOADER
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("hidden");
    }, 650);
  }

  /* ------------------------------------------------------------------------
     2. CUSTOM DESKTOP CURSOR
     ------------------------------------------------------------------------ */
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");
  if (cursorDot && cursorRing && window.innerWidth > 991) {
    window.addEventListener("mousemove", (e) => {
      cursorDot.style.left = `${e.clientX}px`;
      cursorDot.style.top = `${e.clientY}px`;
      cursorRing.style.left = `${e.clientX}px`;
      cursorRing.style.top = `${e.clientY}px`;
    });

    document.querySelectorAll("a, button, .gallery-item, .video-thumb-wrap").forEach((el) => {
      el.addEventListener("mouseenter", () => cursorRing.classList.add("hovering"));
      el.addEventListener("mouseleave", () => cursorRing.classList.remove("hovering"));
    });
  }

  /* ------------------------------------------------------------------------
     3. STICKY NAVBAR & MOBILE HAMBURGER MENU
     ------------------------------------------------------------------------ */
  const navbar = document.querySelector(".navbar");
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const backToTop = document.querySelector(".back-to-top");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar && navbar.classList.add("scrolled");
      backToTop && backToTop.classList.add("show");
    } else {
      navbar && navbar.classList.remove("scrolled");
      backToTop && backToTop.classList.remove("show");
    }
  });

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     4. AOS-STYLE SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll("[data-reveal]");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     5. ANIMATED NUMBER COUNTERS
     ------------------------------------------------------------------------ */
  const counters = document.querySelectorAll("[data-count]");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-count"), 10);
          const suffix = el.getAttribute("data-suffix") || "+";
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 60));

          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = `${target}${suffix}`;
              clearInterval(timer);
            } else {
              el.textContent = `${current}${suffix}`;
            }
          }, 25);

          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  /* ------------------------------------------------------------------------
     6. GALLERY & VIDEO CATEGORY FILTERING
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const filterItems = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filterValue = btn.getAttribute("data-filter");
        filterItems.forEach((item) => {
          const categories = item.getAttribute("data-category").split(" ");
          if (filterValue === "all" || categories.includes(filterValue)) {
            item.style.display = "block";
            setTimeout(() => (item.style.opacity = "1"), 30);
          } else {
            item.style.opacity = "0";
            item.style.display = "none";
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. IMAGE & VIDEO LIGHTBOX SYSTEM
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("mediaLightbox");
  const lightboxBody = document.getElementById("lightboxBody");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  // Image Lightbox triggers
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const title = item.querySelector(".gallery-title")?.textContent || "Indra Singh Bhati Portfolio";
      if (lightbox && lightboxBody && img) {
        lightboxBody.innerHTML = `<img src="${img.src}" alt="${title}">`;
        lightboxCaption.textContent = title;
        lightbox.classList.add("active");
      }
    });
  });

  // Video Lightbox triggers
  document.querySelectorAll(".video-thumb-wrap").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const videoSrc = thumb.getAttribute("data-video");
      const title = thumb.getAttribute("data-title") || "Dance Performance";
      if (lightbox && lightboxBody && videoSrc) {
        lightboxBody.innerHTML = `
          <video controls autoplay playsinline>
            <source src="${videoSrc}" type="video/mp4">
            Your browser does not support HTML5 video playback.
          </video>`;
        lightboxCaption.textContent = title;
        lightbox.classList.add("active");
      }
    });
  });

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove("active");
      if (lightboxBody) lightboxBody.innerHTML = "";
    }
  };

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ------------------------------------------------------------------------
     8. WHATSAPP INQUIRY & BOOKING FORM VALIDATION ENGINE
     ------------------------------------------------------------------------ */
  window.openWhatsAppDirect = function (customCategory = "") {
    const message = `Hello Indra Singh Bhati!
I am interested in booking you for a project.
Name: 
Booking Type: ${customCategory}
Event Date: 
Location: 
Budget: 
Message: 
Please share your availability and details.`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${PORTFOLIO_CONFIG.whatsappNumber}?text=${encoded}`, "_blank");
  };

  const bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      const fields = [
        { id: "fullName", check: (v) => v.trim().length >= 2 },
        { id: "mobileNumber", check: (v) => /^[0-9+\-\s]{8,15}$/.test(v.trim()) },
        { id: "emailAddress", check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) },
        { id: "eventDate", check: (v) => v.trim() !== "" },
        { id: "bookingCategory", check: (v) => v.trim() !== "" },
        { id: "eventLocation", check: (v) => v.trim().length >= 2 },
        { id: "eventBudget", check: (v) => v.trim() !== "" },
        { id: "eventMessage", check: (v) => v.trim().length >= 5 }
      ];

      fields.forEach((field) => {
        const input = document.getElementById(field.id);
        const group = input.closest(".form-group");
        if (!field.check(input.value)) {
          group.classList.add("error");
          isValid = false;
        } else {
          group.classList.remove("error");
        }
      });

      if (!isValid) return;

      const name = document.getElementById("fullName").value.trim();
      const mobile = document.getElementById("mobileNumber").value.trim();
      const email = document.getElementById("emailAddress").value.trim();
      const date = document.getElementById("eventDate").value.trim();
      const category = document.getElementById("bookingCategory").value.trim();
      const location = document.getElementById("eventLocation").value.trim();
      const budget = document.getElementById("eventBudget").value.trim();
      const msg = document.getElementById("eventMessage").value.trim();

      const formattedInquiry = `Hello Indra Singh Bhati!
I am interested in booking you for a project.
Name: ${name}
Mobile: ${mobile}
Email: ${email}
Booking Type: ${category}
Event Date: ${date}
Location: ${location}
Budget: ${budget}
Message: ${msg}
Please share your availability and details.`;

      const whatsappUrl = `https://wa.me/${PORTFOLIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(formattedInquiry)}`;
      window.open(whatsappUrl, "_blank");
    });
  }

  /* ------------------------------------------------------------------------
     9. CONTACT PAGE QUICK INQUIRY FORM
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      const phone = document.getElementById("cPhone").value.trim();
      const subject = document.getElementById("cSubject").value.trim();
      const message = document.getElementById("cMessage").value.trim();

      if (!name || !phone || !message) {
        alert("Please fill in your Name, Contact Number, and Message.");
        return;
      }

      const text = `Hello Indra Singh Bhati!
I am contacting you via your portfolio website.
Name: ${name}
Contact Number: ${phone}
Booking Type / Subject: ${subject || "General Inquiry"}
Message: ${message}
Please share your availability and details.`;

      window.open(`https://wa.me/${PORTFOLIO_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
    });
  }
});


let m = document.getElementById("body")
let change = "white"
function Mode (){
  if(change == "white"){
    m.style.backgroundColor = "black"
    change = "black"
  }else{
    m.style.backgroundColor = "white"
    change = "white"
  }
}