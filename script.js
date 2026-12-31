const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const toast = document.getElementById("toast");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 30);
}
window.addEventListener("scroll", updateHeader);
updateHeader();

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const sectionLinks = [...document.querySelectorAll(".nav-link")];
const sections = sectionLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      sectionLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });
sections.forEach(section => sectionObserver.observe(section));

const counters = document.querySelectorAll(".counter");
let countersStarted = false;
function startCounters() {
  if (countersStarted) return;
  countersStarted = true;
  counters.forEach(counter => {
    const target = Number(counter.dataset.target);
    const duration = 1400;
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(target * eased).toLocaleString("en-IN");
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

const impactSection = document.getElementById("impact");
const counterObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    startCounters();
    counterObserver.disconnect();
  }
}, { threshold: 0.35 });
counterObserver.observe(impactSection);

const customAmountWrap = document.getElementById("customAmountWrap");
document.querySelectorAll('input[name="amount"]').forEach(input => {
  input.addEventListener("change", () => {
    customAmountWrap.classList.toggle("visible", input.value === "custom");
  });
});

function showToast(message) {
  toast.querySelector("span").textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3500);
}

document.getElementById("donationForm").addEventListener("submit", event => {
  event.preventDefault();
  const selected = document.querySelector('input[name="amount"]:checked');
  let amount = selected.value;
  if (amount === "custom") {
    amount = document.getElementById("customAmount").value;
  }
  showToast(amount ? `Thank you for choosing ₹${Number(amount).toLocaleString("en-IN")}! Demo only.` : "Please enter a donation amount.");
});

document.getElementById("volunteerForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Application received! This is a demo submission.");
  event.currentTarget.reset();
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Message ready to send! This is a demo submission.");
  event.currentTarget.reset();
});
