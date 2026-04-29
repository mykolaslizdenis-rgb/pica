/* Pizza Verde — vanilla JS for the standalone HTML version
   Drop next to index.html and styles.css, then add:
   <script src="script.js" defer></script>  before </body>
*/
(function () {
  "use strict";

  /* ---------- 1. Smooth-scroll for in-page anchor links ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    var el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    var top = el.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: top, behavior: "smooth" });
    history.replaceState(null, "", id);
  });

  /* ---------- 2. Header shrink / shadow on scroll ---------- */
  var header = document.querySelector("header.site");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 20) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 3. Mobile menu toggle ---------- */
  var burger = document.querySelector("[data-menu-toggle]");
  var nav = document.querySelector("header.site nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }

  /* ---------- 4. FAQ — only one <details> open at a time ---------- */
  var faqs = document.querySelectorAll(".faq details");
  faqs.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) {
        faqs.forEach(function (other) {
          if (other !== d) other.open = false;
        });
      }
    });
  });

  /* ---------- 5. Reveal-on-scroll for cards & sections ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".card, section h2, .lead").forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  /* ---------- 6. Tap-to-call confirmation on desktop ---------- */
  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var isMobile = /Mobi|Android|iPhone/i.test(navigator.userAgent);
      if (!isMobile) {
        e.preventDefault();
        var num = a.getAttribute("href").replace("tel:", "");
        if (navigator.clipboard) {
          navigator.clipboard.writeText(num).then(function () {
            alert("Telefono numeris nukopijuotas: " + num);
          });
        } else {
          alert("Skambinkite: " + num);
        }
      }
    });
  });

  /* ---------- 7. Footer year ---------- */
  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();

/* ---------- Inline styles required by the JS above ----------
   Add these to styles.css (or a <style> block) for animations:

   header.site.is-scrolled { box-shadow: 0 10px 30px rgba(0,0,0,.4); }
   .reveal { opacity: 0; transform: translateY(20px); transition: opacity .7s ease, transform .7s ease; }
   .reveal.is-visible { opacity: 1; transform: none; }
   @media (max-width: 720px) {
     header.site nav { display: none; position: fixed; inset: 64px 0 0; background: #1a1110;
                       flex-direction: column; padding: 2rem; gap: 1.5rem; }
     header.site nav.is-open { display: flex; }
     [data-menu-toggle] { display: inline-flex; }
   }
*/
