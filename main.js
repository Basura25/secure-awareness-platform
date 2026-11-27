"use strict";

/* ---- 1. DATA: emails list (hardcoded) ---- */
const EMAILS = [
  {
    from: "IT Support <it-helpdesk@secure-login-verify.com>",
    subject: "⚠️ Your password expires TODAY — act now",
    body: "Dear User, your password will expire in 2 hours. Click here immediately to keep your account active: http://secure-login-verify.com/reset",
    isPhish: true,
    reason: "Urgent tone, a fake sender domain (not your real company), and a link to an untrusted site. Classic phishing."
  },
  {
    from: "HR Team <hr@yourcompany.com>",
    subject: "Updated leave policy for 2026",
    body: "Hi team, please find the updated annual leave policy on the company intranet under HR > Policies. Reach out if you have questions.",
    isPhish: false,
    reason: "Known internal sender, no links or attachments, no urgency, and it points to the internal portal. This is a normal email."
  },
  {
    from: "Payroll <payroll@yourcompony.com>",
    subject: "Re: Salary account update required",
    body: "Please confirm your bank details by replying with your account number and online banking password so we can process this month's salary.",
    isPhish: true,
    reason: "Misspelt domain ('yourcompony'), and NO real payroll team ever asks for your banking password. Credential theft attempt."
  },
  {
    from: "Microsoft Teams <noreply@teams.microsoft.com>",
    subject: "You have 2 missed messages",
    body: "You have unread messages in Teams. Open the Teams app to view them.",
    isPhish: false,
    reason: "Legitimate sender domain, no credential requests, and it tells you to open the app yourself rather than clicking a link."
  }
];

/* ---- 2. STATE (track progress) ---- */
let current = 0;   // දැන් පෙන්නන email එකේ index
let score = 0;     // හරි පිළිතුරු ගණන

/* ---- 3. Grab elements once ---- */
const emailBox = document.getElementById("emailBox");
if (emailBox) {   // phishing page එකේ විතරක් run වෙන්න
  const eFrom = document.getElementById("eFrom");
  const eSubject = document.getElementById("eSubject");
  const eBody = document.getElementById("eBody");
  const feedback = document.getElementById("feedback");
  const answers = document.getElementById("answers");
  const nextBtn = document.getElementById("nextBtn");
  const scoreEl = document.getElementById("score");
  const totalEl = document.getElementById("total");

  totalEl.textContent = EMAILS.length;

  /* ---- 4. Show the current email ---- */
  function showEmail() {
    const mail = EMAILS[current];
    eFrom.textContent = mail.from;
    eSubject.textContent = mail.subject;
    eBody.textContent = mail.body;

    feedback.style.display = "none";     // feedback hide
    feedback.className = "feedback";
    answers.style.display = "flex";      // buttons show
    nextBtn.style.display = "none";      // next hide
  }

  /* ---- 5. Check the answer ---- */
  function checkAnswer(userSaidPhish) {
    const mail = EMAILS[current];
    const correct = (userSaidPhish === mail.isPhish);

    if (correct) { score++; scoreEl.textContent = score; }

    feedback.style.display = "block";
    feedback.className = "feedback " + (correct ? "good" : "bad");
    feedback.innerHTML =
      "<b>" + (correct ? "✅ Correct!" : "❌ Not quite.") + "</b> " + mail.reason;

    answers.style.display = "none";                     // buttons hide
    // last email නම් "Finish", නැත්නම් "Next"
    nextBtn.textContent = (current < EMAILS.length - 1) ? "Next email →" : "See result ↻";
    nextBtn.style.display = "inline-block";
  }

  /* ---- 6. Go to next email ---- */
  function nextEmail() {
    current++;
    if (current >= EMAILS.length) {   // ඉවරයි → reset + show score
      alert("You scored " + score + " / " + EMAILS.length + "!");
      current = 0; score = 0; scoreEl.textContent = "0";
    }
    showEmail();
  }

  /* ---- 7. Connect buttons to functions (events) ---- */
  answers.querySelectorAll("button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      checkAnswer(btn.dataset.phish === "true");
    });
  });
  nextBtn.addEventListener("click", nextEmail);

  /* ---- 8. Start ---- */
  showEmail();
}

/* ========================================================
   QUIZ  (quiz.html page එකේ විතරක් run වෙනවා)
   ======================================================== */
const quizBox = document.getElementById("quizBox");
if (quizBox) {

  /* ---- 1. DATA: questions ---- */
  const QUIZ = [
    {
      q: "An email says your account will be closed in 1 hour unless you click a link. What's the biggest red flag?",
      options: ["It has a subject line", "The urgent, threatening tone", "It mentions your account", "It was sent in the morning"],
      answer: 1,
      explain: "Urgency and pressure are classic phishing tactics — they make you act before you think."
    },
    {
      q: "What does ransomware do?",
      options: ["Speeds up your PC", "Encrypts your files and demands payment", "Blocks ads", "Backs up your data"],
      answer: 1,
      explain: "Ransomware locks (encrypts) your files and demands a ransom to unlock them. Never pay — report to IT."
    },
    {
      q: "Why is MFA / 2FA important?",
      options: ["It makes login faster", "It replaces your password", "It adds a second check, so a stolen password isn't enough", "It hides your IP"],
      answer: 2,
      explain: "Multi-factor adds a second proof (a code or app). Even if your password is stolen, the attacker still can't log in."
    },
    {
      q: "Which is the strongest password?",
      options: ["password123", "Your name + birth year", "A long random passphrase like 'Blue!Tiger-Rain92'", "12345678"],
      answer: 2,
      explain: "Length and unpredictability win. A long passphrase is far harder to crack or guess than short, common ones."
    },
    {
      q: "You suspect your work laptop is infected with malware. What should you do FIRST?",
      options: ["Pay any ransom shown", "Keep working normally", "Disconnect from the network and report to IT", "Delete random files"],
      answer: 2,
      explain: "Disconnecting stops it spreading to shared drives and colleagues. Then report to IT — never pay a ransom."
    },
    {
      q: "A caller claims to be from IT and asks for your password to 'fix an issue'. This is:",
      options: ["Normal — always help IT", "Social engineering — never share passwords", "A good security practice", "Only risky if they're rude"],
      answer: 1,
      explain: "Real IT never needs your password. Attackers impersonate trusted people — this is social engineering."
    }
  ];

  /* ---- 2. STATE ---- */
  let qIndex = 0, score = 0, locked = false;

  /* ---- 3. Elements ---- */
  const qText = document.getElementById("qText");
  const optionsEl = document.getElementById("options");
  const fb = document.getElementById("qFeedback");
  const nextBtn = document.getElementById("qNext");
  const fill = document.getElementById("progressFill");
  const resultBox = document.getElementById("resultBox");
  document.getElementById("qTotal").textContent = QUIZ.length;

  /* ---- 4. Show a question ---- */
  function showQuestion() {
    const item = QUIZ[qIndex];
    locked = false;
    qText.textContent = item.q;
    document.getElementById("qNow").textContent = qIndex + 1;
    fill.style.width = (qIndex / QUIZ.length * 100) + "%";

    fb.style.display = "none";
    nextBtn.style.display = "none";

    optionsEl.innerHTML = "";               // පරණ options අයින්
    item.options.forEach(function (opt, i) {
      const b = document.createElement("button");
      b.className = "option";
      b.textContent = opt;
      b.addEventListener("click", function () { selectOption(i, b); });
      optionsEl.appendChild(b);             // screen එකට දානවා
    });
  }

  /* ---- 5. When an option is clicked ---- */
  function selectOption(i, btn) {
    if (locked) return;                     // එක පාරයි පිළිතුරු දෙන්න
    locked = true;
    const item = QUIZ[qIndex];
    const allBtns = optionsEl.querySelectorAll(".option");

    allBtns[item.answer].classList.add("correct");   // හරි එක green
    if (i !== item.answer) {
      btn.classList.add("wrong");           // තෝරපු වැරදි එක red
    } else {
      score++;
    }

    fb.style.display = "block";
    fb.className = "feedback " + (i === item.answer ? "good" : "bad");
    fb.innerHTML = "<b>" + (i === item.answer ? "✅ Correct!" : "❌ Not quite.") + "</b> " + item.explain;

    nextBtn.textContent = (qIndex < QUIZ.length - 1) ? "Next →" : "See my score →";
    nextBtn.style.display = "inline-block";
  }

  /* ---- 6. Next question / finish ---- */
  nextBtn.addEventListener("click", function () {
    qIndex++;
    if (qIndex < QUIZ.length) showQuestion();
    else showResults();
  });

  /* ---- 7. Results screen ---- */
  function showResults() {
    quizBox.style.display = "none";
    resultBox.style.display = "block";
    document.getElementById("rScore").textContent = score;
    document.getElementById("rTotal").textContent = QUIZ.length;

    const pct = score / QUIZ.length;
    const emoji = document.getElementById("rEmoji");
    const title = document.getElementById("rTitle");
    const msg = document.getElementById("rMsg");
    if (pct === 1)      { emoji.textContent = "🏆"; title.textContent = "Perfect score!"; msg.textContent = "You're a true human firewall. Nothing gets past you."; }
    else if (pct >= .6) { emoji.textContent = "🎉"; title.textContent = "Well done!"; msg.textContent = "Solid awareness — review the topics you missed and you're set."; }
    else                { emoji.textContent = "📚"; title.textContent = "Keep learning"; msg.textContent = "Revisit the topics and try again — you'll get there fast."; }
  }

  /* ---- 8. Retry ---- */
  document.getElementById("retryBtn").addEventListener("click", function () {
    qIndex = 0; score = 0;
    resultBox.style.display = "none";
    quizBox.style.display = "block";
    showQuestion();
  });

  /* ---- 9. Start ---- */
  showQuestion();
}