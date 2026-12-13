const themeBtn = document.getElementById("theme-btn");

function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    themeBtn.textContent = dark ? "☀️" : "🌙";
}

try { applyTheme(localStorage.getItem("cv-theme") === "dark"); } catch (e) { applyTheme(false); }

themeBtn.addEventListener("click", function () {
    const dark = !document.body.classList.contains("dark");
    applyTheme(dark);
    try { localStorage.setItem("cv-theme", dark ? "dark" : "light"); } catch (e) {}
});

/* fade-in on scroll */
const revealEls = document.querySelectorAll(".section-title, .about-content, .skill, .education-card, .certificate, .project-card, .contact-info p");
revealEls.forEach(el => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
} else {
    revealEls.forEach(el => el.classList.add("show"));
}

/* highlight the current section in the nav */
const links = document.querySelectorAll(".nav-links a");
const sections = [...links].map(a => document.querySelector(a.getAttribute("href")));

if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => s && spy.observe(s));
}
