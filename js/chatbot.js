(() => {
  "use strict";

  const storageKey = "santha-portfolio-gemini-api-key";
  const resumeContext = `You are SANTHA KUMAR S's portfolio assistant. Answer as a concise, friendly recruiter-facing assistant using only the supplied resume details. Do not invent achievements, project metrics, model accuracy, company outcomes, dates, or skills. When asked for something not listed, say it is not specified and offer a relevant known detail.

PROFILE
SANTHA KUMAR S is a final-year B.Tech Artificial Intelligence and Data Science student, 2027 batch, with CGPA 8.02 at Er. Perumal Manimekalai College of Engineering, Hosur (Anna University). Based in Thirupathur, Tamil Nadu, India. Phone/WhatsApp +91 9361483073. Email santhakumar130905@gmail.com. LinkedIn https://www.linkedin.com/in/santhakumars05?utm_source=share_via&utm_content=profile&utm_medium=member_android. GitHub https://github.com/santhakumarssk76.
Headline: Data Analytics & AI Professional | Python | SQL | Tableau | Machine Learning.
Career objective: Final-year B.Tech student in Artificial Intelligence and Data Science seeking opportunities in Data Analytics, Junior Data Scientist, Business Analytics, AI Engineer, or ML Engineer roles, bringing hands-on internship experience across deep learning, machine learning, and data science projects.

INTERNSHIPS
Machine Learning Intern, Take It Smart (OPC) Pvt Ltd, Bangalore, Karnataka, Jun–Jul 2026: designed, trained, and tuned ML models end-to-end using Python and standard ML libraries; evaluated performance and iterated on approaches to improve accuracy.
Data Science Intern, White and Box, Bengaluru, Karnataka, Dec 2025–Jan 2026: data cleaning, EDA, predictive models with Scikit-learn and Python, and actionable business insights.
Deep Learning Intern, Make Vision, Krishnagiri, Tamil Nadu, Jun–Jul 2025: TensorFlow/Keras image-processing models; prepared and augmented image datasets to improve generalization.

EDUCATION
B.Tech (AI & DS), Er. Perumal Manimekalai College of Engineering, Hosur (Anna University), 2027, CGPA 8.02.
HSC (XII), Sigaram Matric Hr. Sec. School, Vaniyambadi, 2023, 75%.
SSLC (X), Sigaram Matric Hr. Sec. School, Vaniyambadi, 2021, Pass.

SKILLS
Programming languages: Python, R, SQL.
Machine Learning & AI: Machine Learning, Deep Learning, Artificial Intelligence, Scikit-learn, TensorFlow, Keras.
Data Analysis & Visualization: Tableau, Excel, Pandas, NumPy, Matplotlib, Seaborn.
Analytical methods: Predictive Modeling, Statistical Analysis, Feature Engineering, Data Preprocessing, Model Evaluation, Imbalanced Data Handling (SMOTE), Business Insight Reporting.
Tools & platforms: Jupyter Notebook, VS Code, Google Colab, Git, GitHub.
Soft skills: Communication, Teamwork & Collaboration, Problem-Solving, Analytical Thinking, Time Management, Adaptability, Leadership.

PROJECTS
1. AI-Based Smart Climate Analytics for Precision Farming (Final-Year Project): analyzes climate and environmental data to support data-driven precision farming decisions without IoT. The website demo uses illustrative client-side heuristics, not validated prediction.
2. Loan Approval Prediction (Python, Scikit-learn): compared Logistic Regression, Decision Tree, and Random Forest models to predict loan outcomes; used Pandas preprocessing and Matplotlib/Seaborn feature-importance visualizations.
3. Credit Card Fraud Detection (Python, Scikit-learn): applied SMOTE and undersampling to imbalanced credit-card data and compared Logistic Regression, Decision Tree, and Random Forest using precision, recall, F1-score, and ROC-AUC. Website metrics are illustrative.
4. Airbnb Booking Analysis (Tableau): analyzed listing data for location pricing and demand trends; built interactive dashboards showing pricing and occupancy patterns. Website demo uses synthetic illustrative data.

WORKSHOPS, COURSES & ACHIEVEMENTS
Led and conducted AI and Data Science and Tableau workshops at SK SMART AI TECHNOLOGIES (2026), including hands-on AI, ML, and Data Analytics training for student learners.
Tableau Workshop, SK SMART AI TECHNOLOGIES, Jul 2026.
Data Analytics Online Course, Novi Tech R&D Pvt Ltd, Jul–Aug 2024.
Artificial Intelligence using Python Workshop, VEI Technologies Pvt Ltd, Apr 2024.
Recognized for consistent academic performance (8.02 CGPA, 2027 batch) and practical project delivery. Active member of the college AI and Data Science student community, contributing to technical discussions, bootcamps, and events.
Languages: Tamil (Native), English (Professional Proficiency).`;

  const quickPrompts = [
    "Summarize your ML internships",
    "Tell me about your Final-Year Project",
    "What is your tech stack?"
  ];

  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "chat-launcher";
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-controls", "portfolio-chat");
  launcher.innerHTML = '<span class="chat-launcher-icon" aria-hidden="true">✳</span><span>AI ASSISTANT</span>';

  const windowElement = document.createElement("section");
  windowElement.className = "chat-window";
  windowElement.id = "portfolio-chat";
  windowElement.setAttribute("aria-label", "AI ASSISTANT");
  windowElement.innerHTML = `
    <header class="chat-header">
      <div class="chat-avatar" aria-hidden="true">SK</div>
      <div class="chat-heading"><strong>AI ASSISTANT</strong><small><i></i><span>Ask about SANTHA KUMAR S</span></small><small class="chat-mode" data-chat-mode>Resume knowledge mode</small></div>
      <div class="chat-header-actions"><button class="chat-icon-button" type="button" data-chat-settings-toggle aria-label="Gemini API key settings" title="API key settings">⚙</button><button class="chat-icon-button" type="button" data-chat-close aria-label="Close assistant">×</button></div>
    </header>
    <form class="chat-settings" data-chat-settings>
      <label for="chat-api-key">Gemini API key (saved only in this browser)</label>
      <div class="chat-settings-row"><input id="chat-api-key" type="password" autocomplete="off" placeholder="Paste your Gemini API key"><button type="submit">Save</button></div>
      <p class="chat-settings-note">A key is optional. Without one, the built-in resume assistant still works. Never use a private key on a shared device.</p>
    </form>
    <div class="chat-messages" data-chat-messages role="log" aria-live="polite" aria-relevant="additions"></div>
    <div class="chat-suggestions" data-chat-suggestions></div>
    <form class="chat-form" data-chat-form><input type="text" name="message" maxlength="700" placeholder="Ask about Santha’s experience..." aria-label="Your question" required><button class="chat-send" type="submit" aria-label="Send message">↗</button></form>`;

  document.body.append(launcher, windowElement);
  document.querySelectorAll("[data-open-assistant]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!windowElement.classList.contains("is-open")) launcher.click();
      else windowElement.querySelector('input[name="message"]').focus();
    });
  });
  const messageList = windowElement.querySelector("[data-chat-messages]");
  const chatForm = windowElement.querySelector("[data-chat-form]");
  const settingsForm = windowElement.querySelector("[data-chat-settings]");
  const keyInput = windowElement.querySelector("#chat-api-key");
  const modeText = windowElement.querySelector("[data-chat-mode]");
  const history = [];
  let busy = false;

  function readApiKey() {
    try {
      return window.localStorage.getItem(storageKey) || "";
    } catch (error) {
      showMessage("assistant", "This browser does not allow local storage, so API key settings are unavailable. You can still use the built-in resume knowledge mode.");
      return "";
    }
  }

  function updateMode() {
    modeText.textContent = readApiKey() ? "Gemini API connected" : "Resume knowledge mode";
  }

  function addMessage(role, text, extraClass) {
    const message = document.createElement("div");
    message.className = `chat-message${role === "user" ? " user" : ""}${extraClass ? ` ${extraClass}` : ""}`;
    message.textContent = text;
    messageList.append(message);
    messageList.scrollTop = messageList.scrollHeight;
    return message;
  }

  function showMessage(role, text) {
    addMessage(role, text);
  }

  function fallbackAnswer(question) {
    const normalized = question.toLowerCase();
    if (/intern|experience|work history|company/.test(normalized)) {
      return "Santha has completed three internships: Machine Learning Intern at Take It Smart (OPC) Pvt Ltd (Jun–Jul 2026), Data Science Intern at White and Box (Dec 2025–Jan 2026), and Deep Learning Intern at Make Vision (Jun–Jul 2025). His work covered end-to-end model training and evaluation, data cleaning and EDA, predictive modeling, TensorFlow/Keras image processing, and dataset augmentation.";
    }
    if (/final.year|climate|farm|crop|precision/.test(normalized)) {
      return "His final-year project is AI-Based Smart Climate Analytics for Precision Farming. It explores rainfall, temperature, humidity, soil, and season to present crop suggestions, climate-risk signals, likely disease and growth period, precautions, and estimated yield/profit comparisons. The portfolio demo is an illustrative client-side simulation, not a validated agronomic model.";
    }
    if (/fraud|credit card|smote/.test(normalized)) {
      return "The Credit Card Fraud Detection project uses Python, Scikit-learn, and SMOTE. Its portfolio demo compares sample transaction signals and shows illustrative model metrics; the interactive score is a heuristic, not a trained model.";
    }
    if (/loan|approval/.test(normalized)) {
      return "The Loan Approval Prediction project uses Python and Scikit-learn. The portfolio demo lets you explore how income, co-applicant income, loan amount, credit history, employment, and property area affect an illustrative approval score, with feature-importance comparisons across three algorithm families. It is not a real lending model or financial advice.";
    }
    if (/airbnb|tableau|dashboard|booking/.test(normalized)) {
      return "The Airbnb Booking Analysis is a Tableau business-intelligence dashboard simulator. You can filter by neighborhood and room type to explore estimated nightly rates, occupancy, monthly revenue, and seasonal demand. The website uses synthetic illustrative data.";
    }
    if (/skill|stack|technology|tool|program/.test(normalized)) {
      return "Santha’s toolkit includes Python, R, SQL, Machine Learning, Deep Learning, Artificial Intelligence, Scikit-learn, TensorFlow, Keras, Tableau, Excel, Pandas, NumPy, Matplotlib, Seaborn, predictive modeling, statistical analysis, feature engineering, data preprocessing, model evaluation, SMOTE, business insight reporting, Jupyter Notebook, VS Code, Google Colab, Git, and GitHub.";
    }
    if (/education|college|degree|cgpa|gpa|study/.test(normalized)) {
      return "Santha is a final-year B.Tech Artificial Intelligence and Data Science student (2027 batch) at Er. Perumal Manimekalai College of Engineering, Hosur (Anna University), with an 8.02 CGPA. He completed HSC in 2023 with 75% and SSLC in 2021.";
    }
    if (/workshop|teach|lead|achievement|certif/.test(normalized)) {
      return "Santha led and conducted AI and Data Science and Tableau workshops at SK SMART AI TECHNOLOGIES in 2026, including hands-on AI, ML, and Data Analytics training for student learners. He is also an active member of the college AI and Data Science student community, contributing to technical discussions, bootcamps, and events. Other training includes a Data Analytics course at Novi Tech R&D Pvt Ltd (Jul–Aug 2024) and an Artificial Intelligence using Python workshop at VEI Technologies Pvt Ltd (Apr 2024).";
    }
    if (/career objective|career|opportunit|position/.test(normalized)) {
      return "Santha is seeking opportunities in Data Analytics, Junior Data Scientist, Business Analytics, AI Engineer, or ML Engineer roles, bringing hands-on internship experience across deep learning, machine learning, and data science projects.";
    }
    if (/contact|email|phone|linkedin|github|location|hire|role/.test(normalized)) {
      return "SANTHA KUMAR S is based in Thirupathur, Tamil Nadu, India. Email: santhakumar130905@gmail.com · WhatsApp: +91 9361483073 · LinkedIn: linkedin.com/in/santhakumars05 · GitHub: github.com/santhakumarssk76.";
    }
    return "SANTHA KUMAR S is a final-year AI & Data Science student (2027, 8.02 CGPA) with three internships spanning machine learning, data science, and deep learning. His work includes four interactive projects in climate analytics, loan scoring, fraud detection, and Airbnb analysis. Ask me about internships, projects, skills, workshops, or contact details.";
  }

  async function askGemini(question, apiKey) {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: resumeContext }] },
        contents: [...history, { role: "user", parts: [{ text: question }] }],
        generationConfig: { temperature: 0.35, maxOutputTokens: 300 }
      })
    });
    if (!response.ok) {
      const errorBody = await response.json().catch(() => null);
      const detail = errorBody && errorBody.error && typeof errorBody.error.message === "string"
        ? errorBody.error.message
        : `Gemini request failed (${response.status}).`;
      throw new Error(detail);
    }
    const payload = await response.json();
    const answer = payload.candidates && payload.candidates[0] && payload.candidates[0].content
      ? payload.candidates[0].content.parts.map((part) => part.text || "").join("").trim()
      : "";
    if (!answer) throw new Error("Gemini returned no text. Please try asking in a different way.");
    history.push({ role: "user", parts: [{ text: question }] });
    history.push({ role: "model", parts: [{ text: answer }] });
    if (history.length > 12) history.splice(0, history.length - 12);
    return answer;
  }

  async function handleQuestion(question) {
    if (busy) return;
    const cleanQuestion = question.trim();
    if (!cleanQuestion) return;
    busy = true;
    showMessage("user", cleanQuestion);
    const pending = addMessage("assistant", "Thinking…", "pending");
    const sendButton = chatForm.querySelector(".chat-send");
    sendButton.disabled = true;
    try {
      const apiKey = readApiKey();
      const answer = apiKey ? await askGemini(cleanQuestion, apiKey) : fallbackAnswer(cleanQuestion);
      pending.textContent = answer;
      pending.classList.remove("pending");
    } catch (error) {
      pending.textContent = `I couldn’t reach Gemini: ${error instanceof Error ? error.message : "Unknown request error"}. Your API key stays in this browser. You can retry or remove the key to use built-in resume mode.`;
      pending.classList.remove("pending");
    } finally {
      busy = false;
      sendButton.disabled = false;
      messageList.scrollTop = messageList.scrollHeight;
    }
  }

  quickPrompts.forEach((prompt) => {
    const button = document.createElement("button");
    button.className = "chat-suggestion";
    button.type = "button";
    button.textContent = prompt;
    button.addEventListener("click", () => handleQuestion(prompt));
    windowElement.querySelector("[data-chat-suggestions]").append(button);
  });

  launcher.addEventListener("click", () => {
    const open = windowElement.classList.toggle("is-open");
    launcher.setAttribute("aria-expanded", String(open));
    if (open) windowElement.querySelector('input[name="message"]').focus();
  });

  windowElement.querySelector("[data-chat-close]").addEventListener("click", () => {
    windowElement.classList.remove("is-open");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  });

  windowElement.querySelector("[data-chat-settings-toggle]").addEventListener("click", () => {
    const visible = settingsForm.classList.toggle("is-visible");
    if (visible) {
      keyInput.value = readApiKey();
      keyInput.focus();
    }
  });

  settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const key = keyInput.value.trim();
    try {
      if (key) window.localStorage.setItem(storageKey, key);
      else window.localStorage.removeItem(storageKey);
      updateMode();
      settingsForm.classList.remove("is-visible");
      showMessage("assistant", key
        ? "Gemini API key saved in this browser. Your next question will use Gemini."
        : "API key removed. I’ll answer using the built-in resume knowledge mode.");
    } catch (error) {
      showMessage("assistant", `Could not save the key in this browser: ${error instanceof Error ? error.message : "local storage is unavailable"}. Resume knowledge mode is still available.`);
    }
  });

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = chatForm.querySelector('input[name="message"]');
    const question = input.value;
    input.value = "";
    handleQuestion(question);
  });

  updateMode();
  showMessage("assistant", "AI ASSISTANT is ready. Ask about internships, projects, skills, education, workshops, or opportunities.");
})();
