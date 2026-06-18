// ============================================================
//  TYPING EFFECT
// ============================================================
const text = "Smart Devices.\nTrusted Quality.";
let i = 0;
let el = document.getElementById("typingText");

function typeWriter() {
  if (i < text.length) {
    if (text.charAt(i) === "\n") {
      el.innerHTML += "<br>";
    } else {
      el.innerHTML += text.charAt(i);
    }
    i++;
    setTimeout(typeWriter, 80);
  }
}

// ============================================================
//  SCROLL ANIMATIONS
// ============================================================
function checkFade() {
  let elements = document.querySelectorAll(".fade-in");
  elements.forEach(el => {
    let rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", checkFade);

// ============================================================
//  COUNTER ANIMATION
// ============================================================
function startCounters() {
  let counters = document.querySelectorAll(".counter");
  counters.forEach(counter => {
    let target = Number(counter.getAttribute("data-target"));
    let count = 0;
    let step = target / 60;

    let update = setInterval(() => {
      count += step;
      if (count >= target) {
        counter.innerText = target + "+";
        clearInterval(update);
      } else {
        counter.innerText = Math.floor(count) + "+";
      }
    }, 30);
  });
}

// start counter when stats section visible
let statsStarted = false;
window.addEventListener("scroll", () => {
  if (statsStarted) return;
  let stats = document.getElementById("stats");
  if (!stats) return;
  let rect = stats.getBoundingClientRect();
  if (rect.top < window.innerHeight) {
    statsStarted = true;
    startCounters();
  }
});

// ============================================================
//  LIGHTBOX
// ============================================================
function openLightbox(src) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightbox").classList.add("active");
}

document.getElementById("closeLightbox").onclick = () => {
  document.getElementById("lightbox").classList.remove("active");
};

// TABS
function showTab(tabName) {
  document.querySelectorAll(".tab-content").forEach(t => {
    t.classList.remove("active");
  });
  document.querySelectorAll(".tab").forEach(t => {
    t.classList.remove("active");
  });
  document.getElementById(tabName).classList.add("active");
  event.currentTarget.classList.add("active");
}

// ============================================================
//  INIT
// ============================================================
window.onload = () => {
  typeWriter();
  checkFade();

  // add fade-in to all sections
  document.querySelectorAll("section").forEach(s => {
    s.classList.add("fade-in");
  });
}