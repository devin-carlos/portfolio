document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile nav toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive Terminal
  const terminalOutput = document.getElementById("terminalOutput");
  const terminalClear = document.getElementById("terminalClear");

  const terminalCommands = {
    whoami: {
      prompt: "whoami",
      output: [
        "Devin Carlos — Cyber Security Engineer & VAPT Researcher",
        "Role   : Security Researcher & Student Trainer",
        "Focus  : Web/API Pentesting, OWASP Top 10, Digital Forensics",
        "Status : Mentoring students & building security labs"
      ]
    },
    skills: {
      prompt: "cat skills.txt",
      output: [
        "[Offensive]  Web Pentesting, VAPT, API Security, Android/ADB, OWASP Top 10",
        "[Tooling]    Burp Suite, Nmap, Nessus, Metasploit, Wireshark, Postman",
        "[Defense]    SIEM (Splunk), Incident Response, Firewall/IDS/IPS, Secure SDLC",
        "[Systems]    Python, Bash, SQL, Kali Linux, Windows Security"
      ]
    },
    projects: {
      prompt: "ls -la projects/",
      output: [
        "drwxr-xr-x  neurosec/   -> PyQt5 + PyShark + LSTM/GAN Network Anomaly Detector",
        "drwxr-xr-x  safeguard/  -> OWASP Top 10 Audit & Remediation Reporting Suite"
      ]
    },
    mentor: {
      prompt: "./student-tips.sh",
      output: [
        "[1] Learn HTTP & networking before relying on automated scanners.",
        "[2] Validate every finding manually with reproducible PoC steps.",
        "[3] Write remediation-first reports developers can actually fix.",
        "[4] Practice daily in structured CTFs and document your methodology."
      ]
    }
  };

  function appendTerminalBlock(cmdText, lines) {
    if (!terminalOutput) return;

    const cmdLine = document.createElement("div");
    cmdLine.className = "term-line term-cmd";
    cmdLine.textContent = `$ ${cmdText}`;
    terminalOutput.appendChild(cmdLine);

    lines.forEach((line) => {
      const outLine = document.createElement("div");
      outLine.className = "term-line term-out";
      outLine.textContent = line;
      terminalOutput.appendChild(outLine);
    });

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  // Initial terminal greeting
  appendTerminalBlock("whoami", terminalCommands.whoami.output);

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-cmd");
      const entry = terminalCommands[key];
      if (entry) {
        appendTerminalBlock(entry.prompt, entry.output);
      }
    });
  });

  if (terminalClear && terminalOutput) {
    terminalClear.addEventListener("click", () => {
      terminalOutput.innerHTML = "";
      appendTerminalBlock("echo 'Terminal cleared. Select a command below.'", []);
    });
  }

  // Skill category filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  // Project Architecture Modal
  const projectData = {
    neurosec: {
      badge: "AI + NETWORK DEFENSE",
      title: "NeuroSec — Network Anomaly Detection Desktop App",
      summary:
        "A cross-platform desktop tool built to bridge packet-level inspection with deep learning anomaly classification for security analysts and students.",
      points: [
        "Live Packet Pipeline: Captures and parses network flows via PyShark into structured feature vectors.",
        "Hybrid Deep Learning: Combines LSTM sequence modeling with GAN-based anomaly scoring to surface suspicious traffic.",
        "Desktop UX: Built with PyQt5 for cross-platform compatibility and real-time alert inspection."
      ],
      tags: ["Python", "PyQt5", "PyShark", "LSTM", "GAN"]
    },
    safeguard: {
      badge: "VAPT + AUDIT AUTOMATION",
      title: "SafeGuard — OWASP Security Audit & Reporting Suite",
      summary:
        "A structured vulnerability tracking and audit reporting platform created to standardize web and API penetration test deliverables.",
      points: [
        "OWASP Top 10 Checklists: Dedicated verification workflows for both Web Applications and REST APIs.",
        "Auditor Reporting: Generates clean, remediation-focused findings with severity context and mitigation steps.",
        "Relational Storage: Backed by a Java service layer and PostgreSQL schema for repeatable audit histories."
      ],
      tags: ["HTML", "CSS", "JavaScript", "Java", "PostgreSQL"]
    }
  };

  const modal = document.getElementById("projectModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalPoints = document.getElementById("modalPoints");
  const modalTags = document.getElementById("modalTags");
  const modalClose = document.getElementById("modalClose");

  function openProjectModal(projectKey) {
    const data = projectData[projectKey];
    if (!data || !modal) return;

    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalPoints.innerHTML = "";
    data.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      modalPoints.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.hidden = false;
  }

  document.querySelectorAll(".open-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project"));
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", () => {
      modal.hidden = true;
    });

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        modal.hidden = true;
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        modal.hidden = true;
      }
    });
  }

  // Copy contact buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        const prev = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(() => {
          btn.textContent = prev;
        }, 1500);
      } catch {
        btn.textContent = "Select manually";
      }
    });
  });

  // Demo contact form preview
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const topic = String(formData.get("topic") || "");
      formStatus.textContent = `Preview ready for "${topic}" from ${name}. (Static GitHub Pages demo — reach out via email or GitHub!)`;
      contactForm.reset();
    });
  }
});
