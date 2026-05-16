const quizDuration = 20 * 60;
let timerInterval = null;
let remainingSeconds = quizDuration;
let quizStarted = false;

const googleSheetWebAppUrl = "https://script.google.com/macros/s/AKfycbxf-VQ1E3mjK8kq5sH9toNXXmQlVc7-Xn6a7Pc-gHbelS3Kx4OtG6f7oJTqZTxuAXSmYg/exec"; // Your deployed Apps Script web app URL

const sectionInfo = {
  A: {
    title: "SECTION A — Single Correct MCQ",
    instructions: "Each question carries 1 mark. Choose ONE correct answer.",
    summary: "15 Qs x 1 Mark = 15 Marks"
  },
  B: {
    title: "SECTION B — Multiple Select MCQ",
    instructions: "Each question carries 2 marks. Select ALL correct options.",
    summary: "10 Qs x 2 Marks = 20 Marks"
  },
  C: {
    title: "SECTION C — Numerical Type",
    instructions: "Each question carries 3 marks. Write ONE numerical answer.",
    summary: "5 Qs x 3 Marks = 15 Marks"
  }
};

const questions = [
  { id: 1, section: "A", type: "single", prompt: "Which model is the first mathematical model of a biological neuron?", options: ["Perceptron", "Adaline", "McCulloch-Pitts model", "Hopfield network"], correct: "McCulloch-Pitts model", marks: 1 },
  { id: 2, section: "A", type: "single", prompt: "The Perceptron learning algorithm was introduced by:", options: ["Lotfi Zadeh", "Frank Rosenblatt", "Geoffrey Hinton", "Bernard Widrow"], correct: "Frank Rosenblatt", marks: 1 },
  { id: 3, section: "A", type: "single", prompt: "Backpropagation is primarily used to train:", options: ["Fuzzy inference systems", "K-means clusters", "Multilayer neural networks", "Support Vector Machines"], correct: "Multilayer neural networks", marks: 1 },
  { id: 4, section: "A", type: "single", prompt: "Fuzzy sets were introduced by:", options: ["McCulloch (1943)", "Rosenblatt (1958)", "Lotfi Zadeh (1965)", "Hopfield (1982)"], correct: "Lotfi Zadeh (1965)", marks: 1 },
  { id: 5, section: "A", type: "single", prompt: "Defuzzification converts:", options: ["Crisp input to fuzzy values", "Fuzzy rules to output", "Fuzzy output to a crisp value", "Weights to membership functions"], correct: "Fuzzy output to a crisp value", marks: 1 },
  { id: 6, section: "A", type: "single", prompt: "BAM stands for:", options: ["Back-Associative Memory", "Bidirectional Associative Memory", "Binary Activation Model", "Basic ANN Module"], correct: "Bidirectional Associative Memory", marks: 1 },
  { id: 7, section: "A", type: "single", prompt: "Support Vector Machines fall under:", options: ["Unsupervised learning", "Reinforcement learning", "Supervised learning", "Evolutionary computing"], correct: "Supervised learning", marks: 1 },
  { id: 8, section: "A", type: "single", prompt: "ART (Adaptive Resonance Theory) uses which learning type?", options: ["Supervised only", "Reinforcement", "Unsupervised", "Semi-supervised"], correct: "Unsupervised", marks: 1 },
  { id: 9, section: "A", type: "single", prompt: "The Adaline model uses which learning rule?", options: ["Hebbian rule", "Perceptron rule", "Least Mean Squares (LMS) rule", "Genetic rule"], correct: "Least Mean Squares (LMS) rule", marks: 1 },
  { id: 10, section: "A", type: "single", prompt: "K-means is an example of:", options: ["Supervised learning", "Reinforcement learning", "Unsupervised learning", "Deep learning"], correct: "Unsupervised learning", marks: 1 },
  { id: 11, section: "A", type: "single", prompt: "In a fuzzy IF-THEN rule, the part after THEN is called:", options: ["Antecedent", "Premise", "Consequent", "Membership"], correct: "Consequent", marks: 1 },
  { id: 12, section: "A", type: "single", prompt: "Which activation function outputs values strictly between 0 and 1?", options: ["ReLU", "Step function", "Sigmoid function", "Linear function"], correct: "Sigmoid function", marks: 1 },
  { id: 13, section: "A", type: "single", prompt: "PCA (Principal Component Analysis) is primarily used for:", options: ["Classification", "Dimensionality reduction", "Rule generation", "Defuzzification"], correct: "Dimensionality reduction", marks: 1 },
  { id: 14, section: "A", type: "single", prompt: "Which is a Generative algorithm under supervised learning?", options: ["Naive Bayes", "SVM", "K-nearest neighbour", "Decision stump"], correct: "Naive Bayes", marks: 1 },
  { id: 15, section: "A", type: "single", prompt: "A Neuro-Fuzzy system combines:", options: ["Neural networks + genetic algorithms", "Fuzzy logic + neural networks", "SVM + fuzzy sets", "K-means + backpropagation"], correct: "Fuzzy logic + neural networks", marks: 1 },
  { id: 16, section: "B", type: "multiple", prompt: "Which are characteristics of Artificial Neural Networks?", options: ["Massively parallel processing", "Ability to learn from examples", "Uses only crisp Boolean logic", "Fault tolerance due to distributed representation"], correct: ["Massively parallel processing", "Ability to learn from examples", "Fault tolerance due to distributed representation"], marks: 2 },
  { id: 17, section: "B", type: "multiple", prompt: "Which correctly describe the topology of a Multilayer Neural Network?", options: ["Contains at least one hidden layer", "Neurons in same layer connect to each other", "Uses feedforward connections", "Each layer's output is next layer's input"], correct: ["Contains at least one hidden layer", "Uses feedforward connections", "Each layer's output is next layer's input"], marks: 2 },
  { id: 18, section: "B", type: "multiple", prompt: "Standard membership function shapes in fuzzy logic include:", options: ["Triangular", "Gaussian", "Trapezoidal", "Exponential decay only"], correct: ["Triangular", "Gaussian", "Trapezoidal"], marks: 2 },
  { id: 19, section: "B", type: "multiple", prompt: "Unsupervised learning techniques in the syllabus include:", options: ["K-means clustering", "Principal Component Analysis", "Independent Component Analysis", "Support Vector Machine"], correct: ["K-means clustering", "Principal Component Analysis", "Independent Component Analysis"], marks: 2 },
  { id: 20, section: "B", type: "multiple", prompt: "Which statements about BAM are correct?", options: ["It is a type of associative memory", "It stores and retrieves pattern pairs", "It is a feedforward network", "It recalls patterns from noisy inputs"], correct: ["It is a type of associative memory", "It stores and retrieves pattern pairs", "It recalls patterns from noisy inputs"], marks: 2 },
  { id: 21, section: "B", type: "multiple", prompt: "Components of a Fuzzy Inference System (FIS) include:", options: ["Fuzzification module", "Rule base", "Defuzzification module", "Convolution layer"], correct: ["Fuzzification module", "Rule base", "Defuzzification module"], marks: 2 },
  { id: 22, section: "B", type: "multiple", prompt: "Ensemble learning methods include:", options: ["Bagging", "Boosting", "Random Forest", "K-nearest neighbour"], correct: ["Bagging", "Boosting", "Random Forest"], marks: 2 },
  { id: 23, section: "B", type: "multiple", prompt: "Reinforcement learning involves:", options: ["Agent", "Environment", "Reward signal", "Labelled training dataset"], correct: ["Agent", "Environment", "Reward signal"], marks: 2 },
  { id: 24, section: "B", type: "multiple", prompt: "Applications of soft computing include:", options: ["Medical diagnosis", "Pattern recognition", "Combinatorial optimisation", "Traditional SQL querying"], correct: ["Medical diagnosis", "Pattern recognition", "Combinatorial optimisation"], marks: 2 },
  { id: 25, section: "B", type: "multiple", prompt: "Differences between Crisp sets and Fuzzy sets include:", options: ["Crisp sets have membership values of only 0 or 1", "Fuzzy sets allow partial membership between 0 and 1", "Fuzzy sets cannot model uncertainty", "Crisp sets cannot handle ambiguous boundaries"], correct: ["Crisp sets have membership values of only 0 or 1", "Fuzzy sets allow partial membership between 0 and 1", "Crisp sets cannot handle ambiguous boundaries"], marks: 2 },
  { id: 26, section: "C", type: "numeric", prompt: "A McCulloch-Pitts neuron has inputs x1=1, x2=0, x3=1 with weights w1=0.5, w2=0.4, w3=0.6 and threshold theta=1.0. What is the output of the neuron?", correct: "1", marks: 3 },
  { id: 27, section: "C", type: "numeric", prompt: "Calculate the value of the sigmoid function sigma(x) = 1/(1+e^-x) at x = 2. [Use e^2 = 7.389, round answer to 2 decimal places]", correct: "0.88", marks: 3 },
  { id: 28, section: "C", type: "numeric", prompt: "Fuzzy sets A and B are defined on X = {1,2,3,4,5} as: A = { 0.2/1, 0.5/2, 0.8/3, 0.6/4, 0.1/5 } B = { 0.4/1, 0.3/2, 0.9/3, 0.2/4, 0.7/5 } Find A Union B (A U B).", correct: "{ 0.4/1, 0.5/2, 0.9/3, 0.6/4, 0.7/5 }", marks: 3 },
  { id: 29, section: "C", type: "numeric", prompt: "Using the same fuzzy sets A and B from Q28, find A Intersection B (A n B).", correct: "{ 0.2/1, 0.3/2, 0.8/3, 0.2/4, 0.1/5 }", marks: 3 },
  { id: 30, section: "C", type: "numeric", prompt: "Using fuzzy set A from Q28, find the Complement of A (A').", correct: "{ 0.8/1, 0.5/2, 0.2/3, 0.4/4, 0.9/5 }", marks: 3 }
];

function $(selector) {
  return document.querySelector(selector);
}

function formatTime(seconds) {
  const min = String(Math.floor(seconds / 60)).padStart(2, "0");
  const sec = String(seconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function formatDisplayDate(value) {
  const date = value ? new Date(value) : new Date();
  return date.toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
}

function updateQuizDate() {
  const quizDate = $("#quizDateInput").value || new Date().toISOString().slice(0, 10);
  $("#quizDate").textContent = formatDisplayDate(quizDate);
}

function startTimer() {
  remainingSeconds = quizDuration;
  $("#timer").textContent = formatTime(remainingSeconds);

  timerInterval = setInterval(() => {
    remainingSeconds -= 1;
    $("#timer").textContent = formatTime(remainingSeconds);

    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      if (quizStarted) {
        submitQuiz(true);
      }
    }
  }, 1000);
}

function buildQuiz() {
  const quizForm = $("#quizForm");
  quizForm.innerHTML = "";
  let currentSection = null;

  questions.forEach((question, questionIndex) => {
    if (question.section !== currentSection) {
      currentSection = question.section;
      const sectionHeader = document.createElement("div");
      sectionHeader.className = "section-heading";
      sectionHeader.innerHTML = `
        <h3>${sectionInfo[currentSection].title}</h3>
        <p class="section-instructions">${sectionInfo[currentSection].instructions}</p>
      `;
      quizForm.appendChild(sectionHeader);
    }

    const card = document.createElement("article");
    card.className = "question-card";

    const heading = document.createElement("h3");
    heading.textContent = `${questionIndex + 1}. ${question.prompt}`;
    card.appendChild(heading);

    const note = document.createElement("p");
    note.className = "question-note";
    note.textContent = `Marks: ${question.marks}`;
    card.appendChild(note);

    if (question.type === "single" || question.type === "multiple") {
      question.options.forEach((option, optionIndex) => {
        const optionId = `q${question.id}_opt${optionIndex}`;
        const wrapper = document.createElement("label");
        wrapper.className = "option-row";
        wrapper.setAttribute("for", optionId);

        const input = document.createElement("input");
        input.type = question.type === "single" ? "radio" : "checkbox";
        input.name = `question_${question.id}`;
        input.id = optionId;
        input.value = option;

        const text = document.createElement("span");
        text.textContent = option;

        wrapper.appendChild(input);
        wrapper.appendChild(text);
        card.appendChild(wrapper);
      });
    } else if (question.type === "numeric") {
      const wrapper = document.createElement("div");
      wrapper.className = "option-row";
      const input = document.createElement("input");
      input.type = "text";
      input.name = `question_${question.id}`;
      input.placeholder = "Type your numeric answer";
      input.autocomplete = "off";
      wrapper.appendChild(input);
      card.appendChild(wrapper);
    }

    quizForm.appendChild(card);
  });
}

function validateDetails() {
  const name = $("#studentName").value.trim();
  const roll = $("#rollNumber").value.trim();
  const email = $("#emailAddress").value.trim();
  const date = $("#quizDateInput").value;
  return name && roll && email && date;
}

function startQuiz() {
  if (!validateDetails()) {
    alert("Please complete all student details before starting the test.");
    return;
  }

  buildQuiz();
  updateQuizDate();
  $("#studentDetailsPanel").classList.add("hidden");
  $("#quizPanel").classList.remove("hidden");
  $("#resultPanel").classList.add("hidden");
  quizStarted = true;
  startTimer();
}

function safeString(value) {
  return String(value).replace(/"/g, '""');
}

function sendResponsesToSheet(payload) {
  const statusElement = $("#sheetStatus");
  if (!googleSheetWebAppUrl.includes("script.google.com/macros/s/")) {
    statusElement.textContent = "Google Sheets integration is not configured. Paste your Apps Script URL into site.js to enable it.";
    return;
  }

  statusElement.textContent = "Sending responses to Google Sheets...";

  fetch(googleSheetWebAppUrl, {
    method: "POST",
    mode: "no-cors",
    credentials: "omit",
    body: JSON.stringify(payload)
  })
    .then((response) => {
      return response.text().then((text) => ({ ok: response.ok, status: response.status, text }));
    })
    .then(({ ok, status, text }) => {
      if (!ok) {
        statusElement.textContent = `Google Sheet update failed: ${status}. Check deployment settings.`;
        console.error("Sheet send failed", status, text);
        return;
      }
      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch (err) {
        parsed = null;
      }
      statusElement.textContent = "Responses sent to Google Sheets (verification unavailable in no-cors mode).";
    })
    .then(() => {
      statusElement.textContent = "Responses sent to Google Sheets (verification unavailable in no-cors mode).";
    })
    .catch((error) => {
      statusElement.textContent = `Unable to send responses to Google Sheets: ${error.message || error}.`;
      console.error("Sheet send error:", error);
    });
}

function verifyGoogleSheetEndpoint() {
  const statusElement = $("#sheetStatus");
  if (!googleSheetWebAppUrl.includes("script.google.com/macros/s/")) {
    statusElement.textContent = "Google Sheets URL is not configured in site.js.";
    return;
  }

  fetch(googleSheetWebAppUrl, { mode: "cors", credentials: "omit" })
    .then((response) => response.text())
    .then((text) => {
      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch (err) {
        parsed = null;
      }
      if (parsed && parsed.status === "ready") {
        statusElement.textContent = "Google Sheets endpoint reachable.";
      } else {
        statusElement.textContent = "Google Sheets endpoint responded but not as expected. Check web app URL and deployment.";
        console.error("Sheet endpoint response:", text);
      }
    })
    .catch((error) => {
      statusElement.textContent = `Google Sheets endpoint check failed: ${error.message || error}.`;
      console.error("Sheet endpoint error:", error);
    });
}

function createDownloadLink(fileText, fileName, mimeType) {
  const blob = new Blob([fileText], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const downloadButton = $("#downloadButton");

  downloadButton.onclick = () => {
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
  };

  downloadButton.classList.remove("hidden");
}

function createExcelData(name, roll, email, quizDate, rows, score, maxScore) {
  const rowHtml = rows
    .map((row) => {
      const color = row.correct ? "#d6f8d6" : "#f8d6d6";
      return `
      <tr style="background:${color};">
        <td>${safeString(row.prompt)}</td>
        <td>${safeString(row.selected)}</td>
        <td>${safeString(row.correctAnswer)}</td>
        <td>${row.correct ? "Correct" : "Incorrect"}</td>
        <td>${row.marks}</td>
        <td></td>
      </tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #999; padding: 8px; }
    th { background: #f2eddc; }
  </style>
</head>
<body>
  <h2>Soft Computing Quiz Response</h2>
  <p><strong>Name:</strong> ${safeString(name)}</p>
  <p><strong>Roll No:</strong> ${safeString(roll)}</p>
  <p><strong>Email:</strong> ${safeString(email)}</p>
  <p><strong>Quiz Date:</strong> ${safeString(quizDate)}</p>
  <table>
    <tr>
      <th>Question</th>
      <th>Selected Answer</th>
      <th>Correct Answer</th>
      <th>Status</th>
      <th>Marks</th>
      <th>Total Score</th>
    </tr>
    ${rowHtml}
    <tr>
      <td colspan="5" style="font-weight:700;">Final Score</td>
      <td style="font-weight:700;">${score} / ${maxScore}</td>
    </tr>
  </table>
</body>
</html>`;

}

function submitQuiz(autoSubmit = false) {
  if (!quizStarted) {
    return;
  }

  clearInterval(timerInterval);
  quizStarted = false;

  const studentName = $("#studentName").value.trim();
  const rollNumber = $("#rollNumber").value.trim();
  const emailAddress = $("#emailAddress").value.trim();
  const quizDate = formatDisplayDate($("#quizDateInput").value);

  let totalScore = 0;
  let maxScore = 0;
  const resultRows = [];

  questions.forEach((question) => {
    maxScore += question.marks;
    const inputs = Array.from(document.querySelectorAll(`[name='question_${question.id}']`));
    let selected = "";
    let correct = false;

    if (question.type === "single") {
      const checked = inputs.find((input) => input.checked);
      selected = checked ? checked.value : "No answer";
      correct = selected === question.correct;
    } else if (question.type === "multiple") {
      const checkedOptions = inputs.filter((input) => input.checked).map((input) => input.value);
      selected = checkedOptions.length ? checkedOptions.join("; ") : "No answer";
      const selectedSet = new Set(checkedOptions);
      const correctSet = new Set(question.correct);
      correct = selectedSet.size === correctSet.size && question.correct.every((item) => selectedSet.has(item));
    } else if (question.type === "numeric") {
      const value = inputs[0] ? inputs[0].value.trim() : "";
      selected = value || "No answer";
      const normalizedEntry = value.replace(/\s+/g, "").toLowerCase();
      const normalizedAnswer = String(question.correct).replace(/\s+/g, "").toLowerCase();
      correct = normalizedEntry !== "" && normalizedEntry === normalizedAnswer;
    }

    if (correct) {
      totalScore += question.marks;
    }

    resultRows.push({
      prompt: question.prompt,
      selected,
      correctAnswer: question.type === "multiple" ? question.correct.join("; ") : question.correct,
      correct,
      marks: question.marks,
    });
  });

  const scoreText = `You scored ${totalScore} out of ${maxScore}.`;
  $("#resultSummary").textContent = scoreText;
  $("#scoreBreakdown").innerHTML = `<p>${autoSubmit ? "Time is up. " : ""}Final marks are calculated with no negative marking.</p>`;
  $("#resultPanel").classList.remove("hidden");
  createResultTable(resultRows);
  createExcelData(studentName, rollNumber, emailAddress, quizDate, resultRows, totalScore, maxScore);
  sendResponsesToSheet({
    studentName,
    rollNumber,
    emailAddress,
    quizDate,
    totalScore,
    maxScore,
    responses: resultRows.map((row, index) => ({
      questionNumber: index + 1,
      question: row.prompt,
      selectedAnswer: row.selected,
      correctAnswer: row.correctAnswer,
      status: row.correct ? "Correct" : "Incorrect",
      marks: row.marks
    }))
  });
}

function createResultTable(rows) {
  const container = $("#colorTableContainer");
  container.innerHTML = "";

  const table = document.createElement("table");
  const header = document.createElement("tr");
  ["Question", "Your answer", "Correct answer", "Status"].forEach((title) => {
    const th = document.createElement("th");
    th.textContent = title;
    header.appendChild(th);
  });
  table.appendChild(header);

  rows.forEach((row) => {
    const tr = document.createElement("tr");
    tr.className = row.correct ? "correct-row" : "incorrect-row";

    const promptCell = document.createElement("td");
    promptCell.textContent = row.prompt;
    tr.appendChild(promptCell);

    const selectedCell = document.createElement("td");
    selectedCell.textContent = row.selected;
    tr.appendChild(selectedCell);

    const correctCell = document.createElement("td");
    correctCell.textContent = row.correctAnswer;
    tr.appendChild(correctCell);

    const statusCell = document.createElement("td");
    statusCell.textContent = row.correct ? "Correct" : "Incorrect";
    tr.appendChild(statusCell);

    table.appendChild(tr);
  });

  container.appendChild(table);
}

function init() {
  const today = new Date().toISOString().slice(0, 10);
  $("#quizDateInput").value = today;
  updateQuizDate();

  $("#startButton").addEventListener("click", startQuiz);
  $("#submitButton").addEventListener("click", () => submitQuiz(false));
  $("#quizDateInput").addEventListener("change", updateQuizDate);

  verifyGoogleSheetEndpoint();
}

window.addEventListener("DOMContentLoaded", init);
