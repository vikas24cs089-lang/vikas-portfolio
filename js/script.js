/* Shared navigation, reveal animations, typing effect and contact form */
$(function () {
  $(".year").text(new Date().getFullYear());

  $(".menu-toggle").on("click", function () {
    const isOpen = $(".nav-links").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", isOpen ? "true" : "false");
  });

  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
    $(".menu-toggle").attr("aria-expanded", "false");
  });

  // Reveal elements as they enter the viewport.
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
  } else {
    $(".reveal").addClass("is-visible");
  }

  // Small typing animation on the home page.
  const words = ["software development", "web technologies", "problem solving", "building projects"];
  const target = document.getElementById("typing-text");
  if (target) {
    let wordIndex = 0, charIndex = 0, deleting = false;
    function type() {
      const word = words[wordIndex];
      target.textContent = word.substring(0, charIndex);
      if (!deleting && charIndex < word.length) {
        charIndex++;
        setTimeout(type, 75);
      } else if (deleting && charIndex > 0) {
        charIndex--;
        setTimeout(type, 38);
      } else {
        deleting = !deleting;
        if (!deleting) wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, deleting ? 1100 : 250);
      }
    }
    type();
  }

  $(".print-btn").on("click", function () {
    window.print(); // In the print dialog, choose "Save as PDF".
  });

  // Contact form opens the visitor's email application; it does not send automatically.
  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    const name = $("#visitorName").val().trim();
    const email = $("#visitorEmail").val().trim();
    const subject = $("#visitorSubject").val().trim();
    const message = $("#visitorMessage").val().trim();
    if (!name || !email || !subject || !message) {
      $("#formStatus").text("Please complete all fields.");
      return;
    }
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:vikassatihal2005@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $("#formStatus").text("Opening your email application…");
    window.location.href = mailto;
  });
});