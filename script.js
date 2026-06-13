// Ecozza Green Official Website - Interactive Script

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  lucide.createIcons();

  // --- NAVBAR SCROLL EFFECT ---
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar.classList.add("nav-scrolled");
    } else {
      navbar.classList.remove("nav-scrolled");
    }
  });

  // --- MOBILE MENU ---
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  let isMobileMenuOpen = false;

  const toggleMobileMenu = () => {
    isMobileMenuOpen = !isMobileMenuOpen;
    if (isMobileMenuOpen) {
      mobileMenuOverlay.classList.remove("translate-x-full");
      // Animate hamburger lines
      mobileMenuBtn.children[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      mobileMenuBtn.children[1].style.opacity = "0";
      mobileMenuBtn.children[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
      document.body.style.overflow = "hidden"; // Prevent background scroll
    } else {
      mobileMenuOverlay.classList.add("translate-x-full");
      // Reset hamburger lines
      mobileMenuBtn.children[0].style.transform = "none";
      mobileMenuBtn.children[1].style.opacity = "1";
      mobileMenuBtn.children[2].style.transform = "none";
      document.body.style.overflow = "";
    }
  };

  mobileMenuBtn.addEventListener("click", toggleMobileMenu);
  
  // Close menu when clicking links
  mobileNavLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (isMobileMenuOpen) toggleMobileMenu();
    });
  });


  // --- CANVAS INTERACTIVE DOT GRID BACKGROUND ---
  const canvas = document.getElementById("canvas-dot-grid");
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = canvas.offsetWidth);
  let height = (canvas.height = canvas.offsetHeight);

  let mouse = {
    x: width / 2,
    y: height / 2,
    targetX: width / 2,
    targetY: height / 2,
    active: false,
    radius: 180
  };

  // Resize listener
  window.addEventListener("resize", () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    generateGrid();
  });

  // Mouse move listener for parallax / drift
  const heroSection = document.getElementById("hero");
  heroSection.addEventListener("mousemove", (e) => {
    const rect = heroSection.getBoundingClientRect();
    mouse.targetX = e.clientX - rect.left;
    mouse.targetY = e.clientY - rect.top;
    mouse.active = true;
  });

  heroSection.addEventListener("mouseleave", () => {
    mouse.active = false;
  });

  // Dot structure
  let dots = [];
  const spacing = 45; // Grid density spacing

  function generateGrid() {
    dots = [];
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;

    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        dots.push({
          baseX: c * spacing,
          baseY: r * spacing,
          x: c * spacing,
          y: r * spacing,
          vx: 0,
          vy: 0
        });
      }
    }
  }

  generateGrid();

  // Animation Loop
  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    // Inertia for mouse coordination
    if (mouse.active) {
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;
    } else {
      // Return mouse coordinates smoothly to center / float in background
      const time = Date.now() * 0.001;
      mouse.x += (width / 2 + Math.sin(time) * 100 - mouse.x) * 0.03;
      mouse.y += (height / 2 + Math.cos(time) * 100 - mouse.y) * 0.03;
    }

    dots.forEach((dot) => {
      // Distance from dot to mouse
      const dx = mouse.x - dot.baseX;
      const dy = mouse.y - dot.baseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      let offsetX = 0;
      let offsetY = 0;

      if (dist < mouse.radius) {
        // Warp push effect
        const force = (mouse.radius - dist) / mouse.radius;
        const angle = Math.atan2(dy, dx);
        
        // Push dots away from mouse coordinates
        offsetX = -Math.cos(angle) * force * 15;
        offsetY = -Math.sin(angle) * force * 15;
      }

      // Smooth target interpolation
      dot.x += (dot.baseX + offsetX - dot.x) * 0.15;
      dot.y += (dot.baseY + offsetY - dot.y) * 0.15;

      // Draw dot
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, 1.2, 0, Math.PI * 2);

      // Accent color glow if close to mouse coordinates
      if (mouse.active && dist < mouse.radius - 20) {
        const opacity = ((mouse.radius - dist) / mouse.radius) * 0.35;
        ctx.fillStyle = `rgba(74, 222, 128, ${opacity})`;
      } else {
        ctx.fillStyle = "#222222";
      }
      ctx.fill();
    });

    requestAnimationFrame(animateCanvas);
  }

  animateCanvas();


  // --- GSAP ANIMATIONS ---
  gsap.registerPlugin(ScrollTrigger);

  // 1. Hero Load Entrance
  gsap.to("#hero-badge", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.2 });
  gsap.to(".hero-reveal-line", { opacity: 1, y: 0, duration: 1.0, ease: "power4.out", stagger: 0.15, delay: 0.4 });
  gsap.to("#hero-subheadline", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 0.9 });
  gsap.to("#hero-ctas", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: 1.1 });

  // 2. Section Title Reveals
  const titles = document.querySelectorAll(".animate-reveal");
  titles.forEach((title) => {
    gsap.from(title, {
      scrollTrigger: {
        trigger: title,
        start: "top 85%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power2.out"
    });
  });

  // 3. Problem Section Cards Stagger Reveal
  gsap.from("#problem .card-hover-effect", {
    scrollTrigger: {
      trigger: "#problem",
      start: "top 75%",
      toggleActions: "play none none none"
    },
    opacity: 0,
    y: 45,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out"
  });

  // 4. Solution Section Content
  gsap.from("#solution .card-hover-effect", {
    scrollTrigger: {
      trigger: "#solution",
      start: "top 75%",
      toggleActions: "play none none none"
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out"
  });

  // Animate flow arrow dashes infinitely
  gsap.to("#flow-arrow-path", {
    strokeDashoffset: -20,
    ease: "none",
    repeat: -1,
    duration: 0.8
  });

  // 5. Who We Serve Cards Stagger
  gsap.from(".serve-card-hover", {
    scrollTrigger: {
      trigger: "#solution", // Trigger slightly early or when it comes to view
      trigger: ".serve-card-hover",
      start: "top 85%",
      toggleActions: "play none none none"
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.1,
    ease: "power2.out"
  });

  // 6. Why Us Row Reveals
  gsap.from(".why-us-row", {
    scrollTrigger: {
      trigger: ".why-us-row",
      start: "top 90%",
      toggleActions: "play none none none"
    },
    opacity: 0,
    y: 20,
    duration: 0.7,
    stagger: 0.08,
    ease: "power2.out"
  });


  // --- STATS COUNT-UP ANIMATION ---
  const statsElements = document.querySelectorAll(".stats-counter");
  
  statsElements.forEach((stat) => {
    const target = parseFloat(stat.getAttribute("data-target"));
    const suffix = stat.getAttribute("data-suffix") || "";
    
    // For zero landfill, let's start at 100% and countdown to 0
    let startVal = target === 0 ? 100 : 0;
    let endVal = target;

    const dummyObj = { value: startVal };

    gsap.to(dummyObj, {
      scrollTrigger: {
        trigger: stat,
        start: "top 90%",
        toggleActions: "play none none none"
      },
      value: endVal,
      duration: 1.8,
      ease: "power2.out",
      onUpdate: () => {
        if (target === 0) {
          // Format landfill text countdown
          stat.textContent = Math.round(dummyObj.value) + suffix;
        } else if (target === 1) {
          // Interpolate to 1-3
          const currentVal = dummyObj.value;
          if (currentVal < 0.5) {
            stat.textContent = "0" + suffix;
          } else {
            const mapped = Math.min(3, Math.max(1, Math.round(currentVal * 3)));
            stat.textContent = `1–${mapped}` + suffix;
          }
        } else {
          // Standard integer count-up
          stat.textContent = Math.round(dummyObj.value) + suffix;
        }
      }
    });
  });


    // --- HOW IT WORKS TIMELINE DRAWING LINE ---
  const steps = document.querySelectorAll(".timeline-step");
  const svg = document.getElementById("timeline-svg");
  const pathBg = document.getElementById("timeline-path-bg");
  const pathActive = document.getElementById("timeline-path-active");
  let timelineTrigger = null;

  function drawTimelineLine() {
    if (steps.length === 0 || !svg || window.innerWidth < 768) {
      if (svg) svg.style.display = "none";
      if (timelineTrigger) {
        timelineTrigger.kill();
        timelineTrigger = null;
      }
      return;
    }
    svg.style.display = "block";

    const svgRect = svg.getBoundingClientRect();
    const stepRects = Array.from(steps).map(step => {
      // Find the circular step counter inside the card
      const badge = step.querySelector("div");
      const badgeRect = badge.getBoundingClientRect();
      return {
        x: badgeRect.left - svgRect.left + badgeRect.width / 2,
        y: badgeRect.top - svgRect.top + badgeRect.height / 2
      };
    });

    // Generate Path Data
    let pathData = `M ${stepRects[0].x} ${stepRects[0].y}`;
    for (let i = 1; i < stepRects.length; i++) {
      pathData += ` L ${stepRects[i].x} ${stepRects[i].y}`;
    }

    pathBg.setAttribute("d", pathData);
    pathActive.setAttribute("d", pathData);

    const pathLength = pathActive.getTotalLength();
    pathActive.style.strokeDasharray = pathLength;
    pathActive.style.strokeDashoffset = pathLength;

    if (timelineTrigger) {
      timelineTrigger.kill();
    }

    // Create ScrollTrigger to draw the line
    timelineTrigger = ScrollTrigger.create({
      trigger: "#process",
      start: "top 45%",
      end: "bottom 65%",
      scrub: 0.5,
      animation: gsap.to(pathActive, {
        strokeDashoffset: 0,
        ease: "none"
      })
    });
  }

  // Draw timeline initially
  setTimeout(drawTimelineLine, 200);

  // Redraw timeline line on resize
  window.addEventListener("resize", () => {
    setTimeout(drawTimelineLine, 100);
  });


  // --- CONTACT FORM SUBMISSION ---
  const form = document.getElementById("assessment-form");
  const formCard = document.getElementById("assessment-form-card");
  const successState = document.getElementById("form-success-state");
  const successPhone = document.getElementById("success-phone");
  const successRefId = document.getElementById("success-ref-id");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const city = document.getElementById("city").value;
    const propertyType = document.getElementById("property-type").value;
    const message = document.getElementById("message").value;

    // Generate reference ID like EZ-839210
    const rand = Math.floor(100000 + Math.random() * 900000);
    const refId = `EZ-${rand}`;

    // Update Success State fields
    successPhone.textContent = phone;
    successRefId.textContent = refId;

    // Smooth Transition between form and success card
    gsap.to(form, {
      opacity: 0,
      y: -20,
      duration: 0.3,
      onComplete: () => {
        form.classList.add("hidden");
        successState.classList.remove("hidden");
        gsap.fromTo(successState, 
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
        );
      }
    });
  });
});
