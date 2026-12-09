// Beginner-friendly interactions for the portfolio website.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const typingText = document.getElementById("typingText");

  // Mobile navigation: open/close the menu and close it after a link is chosen.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
  navItems.forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Theme switch. The selection is remembered in this browser.
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");
  updateThemeButton();
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    localStorage.setItem("portfolio-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
    updateThemeButton();
  });
  function updateThemeButton() {
    const light = document.body.classList.contains("light-theme");
    themeToggle.textContent = light ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
  }

  // Typing effect cycles through short descriptions.
  const phrases = ["BCA student", "curious learner", "future developer"];
  let phraseIndex = 0, characterIndex = 0, deleting = false;
  function typePhrase() {
    const phrase = phrases[phraseIndex];
    typingText.textContent = phrase.substring(0, characterIndex);
    if (!deleting && characterIndex < phrase.length) {
      characterIndex++;
      setTimeout(typePhrase, 95);
    } else if (deleting && characterIndex > 0) {
      characterIndex--;
      setTimeout(typePhrase, 45);
    } else {
      deleting = !deleting;
      if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typePhrase, 700);
    }
  }
  if (typingText) typePhrase();

  // Reveal sections as they enter the screen.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => sectionObserver.observe(section));

  // Show the back-to-top button after scrolling.
  window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 500));
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Create a simple downloadable starter resume as a text file.
  document.getElementById("downloadResume").addEventListener("click", () => {
    const resume = `HRITHIK KRISHNA T
BCA First-Year Student
Jain University, Kochi

PROFILE
Enthusiastic BCA student interested in programming, technology, problem-solving and building digital projects.

SKILLS
Edit this section to include only skills you have genuinely learned.

EDUCATION
Bachelor of Computer Applications (BCA) — Jain University, Kochi
First Year

PROJECTS
Add your completed projects and repository links here.

ACHIEVEMENTS & CERTIFICATIONS
Add only genuine achievements and certificates here.

CONTACT
Email: your.email@example.com
GitHub: Add your profile link
LinkedIn: Add your profile link
`;
    const file = new Blob([resume], { type: "text/plain" });
    const url = URL.createObjectURL(file);
    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = "Hrithik-Krishna-T-Resume.txt";
    downloadLink.click();
    URL.revokeObjectURL(url);
  });

  // Certificate preview: shows a reminder until a real certificate is added.
  const certificateDialog = document.getElementById("certificateDialog");
  const dialogTitle = document.getElementById("dialogTitle");
  document.querySelectorAll(".certificate-view").forEach(button => {
    button.addEventListener("click", () => {
      dialogTitle.textContent = button.dataset.certificate;
      certificateDialog.showModal();
    });
  });
  document.getElementById("dialogClose").addEventListener("click", () => certificateDialog.close());
  document.getElementById("dialogOk").addEventListener("click", () => certificateDialog.close());
  certificateDialog.addEventListener("click", event => {
    if (event.target === certificateDialog) certificateDialog.close();
  });

  // Contact form checks input only. No message is sent because there is no backend.
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const fields = ["name", "email", "subject", "message"].map(id => document.getElementById(id));
    let valid = true;
    fields.forEach(field => {
      const isEmpty = field.value.trim() === "";
      const badEmail = field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
      field.classList.toggle("invalid", isEmpty || badEmail);
      if (isEmpty || badEmail) valid = false;
    });
    if (!valid) {
      formNote.textContent = "Please complete every field and enter a valid email address.";
      formNote.className = "form-note error";
    } else {
      formNote.textContent = "Looks good! This demo does not send messages. Add a backend or form service to enable sending.";
      formNote.className = "form-note success";
      contactForm.reset();
      fields.forEach(field => field.classList.remove("invalid"));
    }
  });
  document.querySelectorAll(".form-row input, .form-row textarea").forEach(field => {
    field.addEventListener("input", () => field.classList.remove("invalid"));
  });

  // Keep the footer year current.
  document.getElementById("year").textContent = new Date().getFullYear();
});
