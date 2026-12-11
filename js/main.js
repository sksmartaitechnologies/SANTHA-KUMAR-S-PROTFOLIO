(() => {
  "use strict";

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navLinks.classList.toggle("is-open", !isOpen);
    });
    navLinks.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement && window.matchMedia("(max-width: 640px)").matches) {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
    document.addEventListener("click", (event) => {
      if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      }
    });
  }

  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const resumeModal = document.createElement("div");
  resumeModal.className = "resume-modal";
  resumeModal.setAttribute("aria-hidden", "true");
  resumeModal.innerHTML = `
    <div class="resume-modal-backdrop" data-resume-close></div>
    <section class="resume-modal-panel" role="dialog" aria-modal="true" aria-labelledby="resume-modal-title">
      <header class="resume-modal-header">
        <div><span class="eyebrow">SANTHA KUMAR S</span><h2 id="resume-modal-title">Resume preview</h2></div>
        <div class="resume-modal-actions">
          <button class="button button-primary" type="button" data-resume-download>Download SK_RESUME.pdf <span aria-hidden="true">↓</span></button>
          <button class="button button-secondary" type="button" data-resume-print>Print / Save as PDF</button>
          <button class="button button-secondary resume-modal-close" type="button" data-resume-close>Close</button>
        </div>
      </header>
      <div class="resume-modal-content">
        <article id="sk-resume-document" aria-label="Two-page resume">
          <section class="sk-resume-sheet" aria-label="Resume page 1">
            <header class="sk-resume-header">
              <h1>SANTHA KUMAR S</h1>
              <p>Data Analytics &amp; AI Professional | Python | SQL | Tableau | Machine Learning</p>
              <div>Thirupathur, Tamil Nadu | +91 9361483073 | santhakumar130905@gmail.com</div>
              <div>linkedin.com/in/santhakumars05 | github.com/santhakumarssk76</div>
            </header>
            <section class="sk-resume-section"><h2>CAREER OBJECTIVE</h2><p>Final-year B.Tech student in Artificial Intelligence and Data Science seeking opportunities in Data Analytics, Junior Data Scientist, Business Analytics, AI Engineer, or ML Engineer roles. Bringing hands-on internship experience across deep learning, machine learning, and data science projects, along with strong proficiency in Python, SQL, and Tableau to deliver data-driven, actionable business insights.</p></section>
            <section class="sk-resume-section"><h2>EDUCATION</h2>
              <p><strong>B.Tech in Artificial Intelligence and Data Science</strong> | Er. Perumal Manimekalai College of Engineering, Hosur (Anna University) | 2027 | CGPA: 8.02</p>
              <p><strong>HSC (XII)</strong> | Sigaram Matric Hr. Sec. School, Vaniyambadi, Tamil Nadu (State Board) | 2023 | 75%</p>
              <p><strong>SSLC (X)</strong> | Sigaram Matric Hr. Sec. School, Vaniyambadi, Tamil Nadu (State Board) | 2021 | Pass</p>
            </section>
            <section class="sk-resume-section"><h2>TECHNICAL SKILLS</h2>
              <p><strong>Programming Languages:</strong> Python, R, SQL</p>
              <p><strong>Machine Learning &amp; AI:</strong> Machine Learning, Deep Learning, Artificial Intelligence, Scikit-learn, TensorFlow, Keras</p>
              <p><strong>Data Analysis &amp; Visualization:</strong> Tableau, Excel, Pandas, NumPy, Matplotlib, Seaborn</p>
              <p><strong>Tools &amp; Platforms:</strong> Jupyter Notebook, VS Code, Google Colab, Git, GitHub</p>
              <p><strong>Analytical Methods:</strong> Predictive Modeling, Statistical Analysis, Feature Engineering, Data Preprocessing, Model Evaluation, Imbalanced Data Handling (SMOTE), Business Insight Reporting</p>
              <p><strong>Soft Skills:</strong> Communication, Teamwork &amp; Collaboration, Problem-Solving, Analytical Thinking, Time Management, Adaptability, Leadership</p>
            </section>
            <section class="sk-resume-section"><h2>EXPERIENCE</h2>
              <h3><strong>Machine Learning Intern</strong> | Take It Smart (OPC) Pvt Ltd, Bangalore, Karnataka | Jun 2026 - Jul 2026</h3>
              <ul><li>Designed, trained, and tuned machine learning models end-to-end using Python and standard ML libraries.</li><li>Evaluated model performance and iterated on approaches to improve overall accuracy.</li><li>Compared model configurations and tuned hyperparameters to improve predictive performance.</li></ul>
              <h3><strong>Data Science Intern</strong> | White and Box, Bengaluru, Karnataka | Dec 2025 - Jan 2026</h3>
              <ul><li>Performed data cleaning and built predictive models using Scikit-learn and Python.</li><li>Translated analytical findings into clear, actionable insights for the team.</li><li>Used Python data-analysis libraries to prepare datasets and communicate findings to the team.</li></ul>
              <h3><strong>Deep Learning Intern</strong> | Make Vision, Krishnagiri, Tamil Nadu | Jun 2025 - Jul 2025</h3>
              <ul><li>Built and trained deep learning models using TensorFlow and Keras for image processing tasks.</li><li>Prepared and augmented image datasets to improve model accuracy and generalization.</li><li>Trained and evaluated deep learning models, monitoring accuracy across training iterations.</li></ul>
            </section>
            <section class="sk-resume-section"><h2>PROJECTS</h2>
              <h3><strong>AI-Based Smart Climate Analytics for Precision Farming</strong></h3>
              <ul><li>Developed an AI-based analytics solution to interpret climate data and support data-driven precision farming decisions.</li><li>Applied machine learning and data analysis techniques to identify key environmental factors affecting crop outcomes.</li></ul>
              <h3><strong>Loan Approval Prediction</strong></h3>
              <ul><li>Built and compared Logistic Regression, Decision Tree, and Random Forest models to predict loan approval outcomes.</li><li>Performed data preprocessing and cleaning with Pandas and trained and evaluated models using Scikit-learn.</li><li>Visualized feature importance with Matplotlib and Seaborn to identify key factors driving approval decisions.</li></ul>
            </section>
          </section>
          <div class="html2pdf__page-break" aria-hidden="true"></div>
          <section class="sk-resume-sheet" aria-label="Resume page 2">
            <section class="sk-resume-section"><h2>PROJECTS (CONTINUED)</h2>
              <h3><strong>Credit Card Fraud Detection</strong></h3>
              <ul><li>Built a fraud-detection classifier for a highly imbalanced credit card dataset.</li><li>Applied SMOTE and undersampling to balance data before training.</li><li>Compared Logistic Regression, Decision Tree, and Random Forest models using precision, recall, F1-score, and ROC-AUC.</li></ul>
              <h3><strong>Airbnb Booking Analysis</strong></h3>
              <ul><li>Analyzed Airbnb listings data to uncover pricing and demand trends across locations.</li><li>Built interactive Tableau dashboards to visualize pricing and occupancy patterns.</li><li>Delivered insights to support data-driven pricing and occupancy decisions.</li></ul>
            </section>
            <section class="sk-resume-section"><h2>CERTIFICATIONS &amp; WORKSHOPS</h2><ul>
              <li>Tableau Workshop, SK Smart AI Technologies | Jul 2026</li>
              <li>Data Analytics Online Course, Novi Tech R&amp;D Pvt Ltd | Jul - Aug 2024</li>
              <li>Artificial Intelligence using Python Workshop, VEI Technologies Pvt Ltd | Apr 2024</li>
            </ul></section>
            <section class="sk-resume-section"><h2>ACHIEVEMENTS</h2><ul>
              <li>Conducted an AI and Data Science workshop at SK Smart AI Technologies (2026).</li>
              <li>Led and conducted Tableau training sessions for student learners.</li>
              <li>Delivered hands-on training on AI, Machine Learning, and Data Analytics tools to student participants.</li>
              <li>Recognized for consistent academic performance and practical project delivery in AI and Data Science.</li>
            </ul></section>
            <section class="sk-resume-section"><h2>CO-CURRICULAR ACTIVITIES</h2><ul>
              <li>Participated in AI, Data Science, Machine Learning, and Business Analytics workshops and bootcamps.</li>
              <li>Active member of the college's AI and Data Science student community, contributing to technical discussions and events.</li>
            </ul></section>
            <section class="sk-resume-section"><h2>LANGUAGES</h2><p>Tamil (Native) | English (Professional Proficiency)</p></section>
          </section>
        </article>
        <p class="resume-download-status" id="resume-download-status" role="status" aria-live="polite"></p>
      </div>
    </section>`;
  document.body.append(resumeModal);

  let resumeOpener = null;
  let downloadInProgress = false;
  const resumeStatus = resumeModal.querySelector("#resume-download-status");
  const resumeElement = resumeModal.querySelector("#sk-resume-document");
  const sourceResumePath = "./assets/SK%20RESUME.pdf";

  function openResume(opener) {
    resumeOpener = opener instanceof HTMLElement ? opener : null;
    resumeModal.classList.add("is-open");
    resumeModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("resume-open");
    document.body.style.overflow = "hidden";
    resumeModal.querySelector(".resume-modal-close").focus();
  }

  const closeResume = () => {
    resumeModal.classList.remove("is-open");
    resumeModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("resume-open");
    document.body.style.overflow = "";
    if (resumeOpener instanceof HTMLElement) resumeOpener.focus();
  };
  document.querySelectorAll("[data-resume-open]").forEach((button) => {
    button.addEventListener("click", () => {
      openResume(button);
    });
  });
  resumeModal.querySelectorAll("[data-resume-close]").forEach((button) => button.addEventListener("click", closeResume));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && resumeModal.classList.contains("is-open")) closeResume();
  });
  resumeModal.querySelector("[data-resume-print]").addEventListener("click", () => {
    document.body.classList.add("printing-resume");
    window.print();
  });
  window.addEventListener("afterprint", () => document.body.classList.remove("printing-resume"));

  async function downloadResume(opener) {
    if (downloadInProgress) return;
    downloadInProgress = true;
    const buttons = document.querySelectorAll("[data-resume-download]");
    buttons.forEach((button) => {
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
    });

    try {
      let sourcePdfAvailable = false;
      if (location.protocol !== "file:") {
        try {
          const response = await fetch(sourceResumePath, { method: "HEAD" });
          sourcePdfAvailable = response.ok;
        } catch (error) {
          if (!(error instanceof TypeError)) throw error;
        }
      }

      if (sourcePdfAvailable) {
        const link = document.createElement("a");
        link.href = sourceResumePath;
        link.download = "SK_RESUME.pdf";
        document.body.append(link);
        link.click();
        link.remove();
        return;
      }

      if (typeof window.html2pdf !== "function") {
        openResume(opener);
        resumeStatus.textContent = "The PDF generator could not load. Use Print / Save as PDF, or check your internet connection and try again.";
        return;
      }

      openResume(opener);
      resumeStatus.textContent = "Generating SK_RESUME.pdf…";
      resumeElement.classList.add("resume-pdf-generating");
      try {
        await window.html2pdf().set({
          margin: [10, 10, 10, 10],
          filename: "SK_RESUME.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          pagebreak: { mode: ["css"] }
        }).from(resumeElement).save();
      } finally {
        resumeElement.classList.remove("resume-pdf-generating");
      }
      resumeStatus.textContent = "SK_RESUME.pdf downloaded.";
    } catch (error) {
      openResume(opener);
      resumeStatus.textContent = `Could not create SK_RESUME.pdf: ${error instanceof Error ? error.message : "Unexpected PDF generation error"}`;
    } finally {
      downloadInProgress = false;
      buttons.forEach((button) => {
        button.disabled = false;
        button.removeAttribute("aria-busy");
      });
    }
  }
  document.querySelectorAll("[data-resume-download]").forEach((button) => {
    button.addEventListener("click", () => downloadResume(button));
  });

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const rotateY = (x - 0.5) * 5;
      const rotateX = (0.5 - y) * 5;
      card.style.transform = `perspective(850px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll(".project-cover-image, .featured-image").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.closest(".project-photo")?.classList.add("image-fallback");
    }, { once: true });
  });

  const filterButtons = document.querySelectorAll(".filter-chip");
  const projectCards = document.querySelectorAll("[data-project]");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter");
      filterButtons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(/\s+/);
        card.hidden = filter !== "all" && !categories.includes(filter);
      });
    });
  });

  const copyFeedback = document.querySelector("#copy-feedback");
  document.querySelectorAll(".copy-contact").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");
      if (!value || !copyFeedback) return;
      try {
        await navigator.clipboard.writeText(value);
        copyFeedback.textContent = "Copied to clipboard.";
      } catch {
        copyFeedback.textContent = `Clipboard access unavailable. Copy manually: ${value}`;
      }
    });
  });

  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    const formActions = document.querySelector("#form-actions");
    contactForm.addEventListener("input", () => {
      if (formActions instanceof HTMLElement) formActions.hidden = true;
    });
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const feedback = document.querySelector("#form-feedback");
      if (!(contactForm instanceof HTMLFormElement) || !contactForm.reportValidity() || !feedback) return;
      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const topic = String(formData.get("subject") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const emailLink = document.querySelector("#send-email");
      const whatsappLink = document.querySelector("#send-whatsapp");
      if (!(emailLink instanceof HTMLAnchorElement) || !(whatsappLink instanceof HTMLAnchorElement) || !(formActions instanceof HTMLElement)) return;

      const emailBody = [`Name: ${name}`, `Email: ${email}`, `Topic: ${topic}`, "", message].join("\n");
      emailLink.href = `mailto:santhakumar130905@gmail.com?subject=Portfolio%20Inquiry%20-%20SANTHA%20KUMAR%20S&body=${encodeURIComponent(emailBody)}`;
      const whatsappBody = [`Hello SANTHA KUMAR S,`, `Name: ${name}`, `Email: ${email}`, `Topic: ${topic}`, "", message].join("\n");
      whatsappLink.href = `https://wa.me/919361483073?text=${encodeURIComponent(whatsappBody)}`;
      formActions.hidden = false;
      feedback.textContent = `Thanks, ${name} — choose an option below to send your message.`;
      feedback.classList.remove("is-visible");
      void feedback.offsetWidth;
      feedback.classList.add("is-visible");
    });
  }
})();
