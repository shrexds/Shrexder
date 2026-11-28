// ===== Scroll reveal animation =====
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== Highlight the nav link for the section in view =====
const navLinks = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: "-50% 0px -50% 0px" }
);

document.querySelectorAll("main section[id]").forEach((section) => navObserver.observe(section));

// ===== Password strength checker =====
const pwInput = document.getElementById("pwInput");
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

const strengthLevels = [
  { label: "Very weak", width: "10%", color: "#ff4f4f" },
  { label: "Weak", width: "30%", color: "#ff8a4f" },
  { label: "Fair", width: "50%", color: "#e9e998" },
  { label: "Strong", width: "75%", color: "#2fa3a3" },
  { label: "Very strong", width: "100%", color: "#1f7a4d" },
];

function scorePassword(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score; // 0 to 5
}

pwInput.addEventListener("input", () => {
  const pw = pwInput.value;

  if (!pw) {
    strengthFill.style.width = "0";
    strengthText.textContent = "Waiting for input...";
    return;
  }

  const index = Math.min(Math.max(scorePassword(pw) - 1, 0), strengthLevels.length - 1);
  const level = strengthLevels[index];

  strengthFill.style.width = level.width;
  strengthFill.style.background = level.color;
  strengthText.textContent = `Strength: ${level.label}`;
});

// ===== Cyber tip generator =====
const tips = [
  "Use a password manager so every account gets a unique, strong password.",
  "Turn on two-factor authentication wherever it is offered.",
  "Never reuse the same password across multiple sites.",
  "Be suspicious of urgent emails asking you to click a link or log in.",
  "Keep your software and operating system updated to patch known vulnerabilities.",
  "Check the URL carefully before entering credentials on any website.",
  "Avoid public Wi-Fi for sensitive tasks, or use a trusted VPN.",
  "Back up important files regularly, ideally following the 3-2-1 rule.",
];

const tipText = document.getElementById("tipText");

document.getElementById("activityButton").addEventListener("click", () => {
  const random = Math.floor(Math.random() * tips.length);
  tipText.textContent = tips[random];
});

// ===== Cyber Zone quiz =====
const questions = [
  {
    q: "What does 2FA stand for?",
    options: ["Two-Factor Authentication", "Two-Field Access", "Dual File Algorithm", "Second Firewall Alert"],
    answer: 0,
  },
  {
    q: "What is the safest way to store passwords?",
    options: ["Plain text file", "Sticky note on the monitor", "Hashed with a salt", "Emailing them to yourself"],
    answer: 2,
  },
  {
    q: "What is phishing?",
    options: [
      "Scanning a network for open ports",
      "Tricking users into revealing sensitive data",
      "Encrypting files for ransom",
      "Flooding a server with traffic",
    ],
    answer: 1,
  },
  {
    q: "Which port does HTTPS use by default?",
    options: ["80", "21", "22", "443"],
    answer: 3,
  },
  {
    q: "What does XSS stand for?",
    options: ["Cross-Site Scripting", "Extra Secure Socket", "XML Syntax Standard", "External Server Script"],
    answer: 0,
  },
];

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const challengeEl = document.getElementById("challenge");
const cyberBtn = document.getElementById("cyberButton");

let currentIndex = 0;
let score = 0;
let answered = false;
let started = false;

function renderQuestion() {
  answered = false;
  const item = questions[currentIndex];

  questionEl.textContent = `Q${currentIndex + 1}/${questions.length}: ${item.q}`;
  optionsEl.innerHTML = "";
  challengeEl.textContent = "";

  item.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.addEventListener("click", () => selectAnswer(i, btn));
    optionsEl.appendChild(btn);
  });

  cyberBtn.textContent = "Next";
  cyberBtn.disabled = true;
}

function selectAnswer(choice, btn) {
  if (answered) return;
  answered = true;

  const correct = questions[currentIndex].answer;
  const buttons = [...optionsEl.children];
  buttons.forEach((b) => (b.disabled = true));

  if (choice === correct) {
    score++;
    btn.classList.add("correct");
    challengeEl.textContent = "Correct! ✅";
  } else {
    btn.classList.add("wrong");
    buttons[correct].classList.add("correct");
    challengeEl.textContent = "Not quite. The right answer is highlighted.";
  }

  const isLast = currentIndex === questions.length - 1;
  cyberBtn.textContent = isLast ? "See Results" : "Next";
  cyberBtn.disabled = false;
}

function showResults() {
  started = false;
  questionEl.textContent = "Challenge complete!";
  optionsEl.innerHTML = "";

  const percent = Math.round((score / questions.length) * 100);
  challengeEl.textContent = `You scored ${score} out of ${questions.length} (${percent}%).`;

  cyberBtn.textContent = "Restart";
  cyberBtn.disabled = false;
}

cyberBtn.addEventListener("click", () => {
  if (!started) {
    started = true;
    currentIndex = 0;
    score = 0;
    renderQuestion();
    return;
  }

  if (!answered) return;

  currentIndex++;
  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResults();
  }
});