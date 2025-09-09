   // Header scroll effect
      window.addEventListener("scroll", () => {
        const header = document.getElementById("header");
        if (window.scrollY > 100) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      });

      // Scroll reveal animation
      const revealElements = document.querySelectorAll(".reveal");

      const revealOnScroll = () => {
        revealElements.forEach((element) => {
          const elementTop = element.getBoundingClientRect().top;
          const elementVisible = 150;

          if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add("active");
          }
        });
      };

      window.addEventListener("scroll", revealOnScroll);
      revealOnScroll(); // Check on load

      // Smooth scrolling for navigation links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute("href"));
          if (target) {
            target.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        });
      });

      // Form submission
      document
        .querySelector(".contact-form")
        .addEventListener("submit", function (e) {
          e.preventDefault();

          // Get form data
          const formData = new FormData(this);
          const name = formData.get("name");
          const email = formData.get("email");
          const message = formData.get("message");

          // Simple validation
          if (!name || !email || !message) {
            alert("Por favor, completa todos los campos.");
            return;
          }

          // Simulate form submission
          const submitBtn = this.querySelector('button[type="submit"]');
          const originalText = submitBtn.textContent;

          submitBtn.textContent = "Enviando...";
          submitBtn.disabled = true;

          setTimeout(() => {
            alert("¡Mensaje enviado exitosamente! Te contactaré pronto.");
            this.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
          }, 2000);
        });

      // Add parallax effect to hero section
      window.addEventListener("scroll", () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector(".hero");
        if (hero) {
          hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
      });

    

      // Add loading animation
      window.addEventListener("load", () => {
        document.body.classList.add("loaded");

        // Trigger scroll reveal immediately for elements in view
        setTimeout(revealOnScroll, 500);
      });

      // Add intersection observer for better performance
      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
              }
            });
          },
          {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px",
          }
        );

        revealElements.forEach((element) => {
          observer.observe(element);
        });
      }

      // Add mobile menu functionality (basic)
      const mobileToggle = document.querySelector(".mobile-menu-toggle");
      const navMenu = document.querySelector(".nav-menu");

      if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", () => {
          navMenu.classList.toggle("active");
        });
      }

      // Add scroll progress indicator
      const createScrollProgress = () => {
        const progressBar = document.createElement("div");
        progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 0%;
                height: 3px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                z-index: 9999;
                transition: width 0.1s ease;
            `;
        document.body.appendChild(progressBar);

        window.addEventListener("scroll", () => {
          const winScroll =
            document.body.scrollTop || document.documentElement.scrollTop;
          const height =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;
          const scrolled = (winScroll / height) * 100;
          progressBar.style.width = scrolled + "%";
        });
      };

      createScrollProgress();

      // Add testimonial carousel functionality
      let currentTestimonial = 0;
      const testimonials = document.querySelectorAll(".testimonial-card");

      const showTestimonial = (index) => {
        testimonials.forEach((testimonial, i) => {
          testimonial.style.display = i === index ? "block" : "none";
        });
      };

      const nextTestimonial = () => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
      };

      // Auto-rotate testimonials
      if (testimonials.length > 1) {
        showTestimonial(0);
        setInterval(nextTestimonial, 5000);
      }

      // Add random floating particles effect
      const createParticles = () => {
        const particlesContainer = document.createElement("div");
        particlesContainer.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 1;
            `;
        document.body.appendChild(particlesContainer);

        for (let i = 0; i < 20; i++) {
          const particle = document.createElement("div");
          particle.style.cssText = `
                    position: absolute;
                    width: 2px;
                    height: 2px;
                    background: rgba(102, 126, 234, 0.3);
                    border-radius: 50%;
                    animation: float ${
                      3 + Math.random() * 4
                    }s ease-in-out infinite;
                    animation-delay: ${Math.random() * 5}s;
                `;
          particle.style.left = Math.random() * 100 + "%";
          particle.style.top = Math.random() * 100 + "%";
          particlesContainer.appendChild(particle);
        }
      };

      // Add CSS for particle animation
      const particleStyle = document.createElement("style");
      particleStyle.textContent = `
            @keyframes float {
                0%, 100% { transform: translateY(0px) scale(1); opacity: 0.3; }
                50% { transform: translateY(-20px) scale(1.1); opacity: 0.6; }
            }
        `;
      document.head.appendChild(particleStyle);

      createParticles();