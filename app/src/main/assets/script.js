
let questionBank = null;
let currentQuestions = [];
let currentIndex = 0;
let selectedSubject = "All";
let selectedType = "mcq";

const typeNames = {
    mcq: "MCQ Practice",
    short: "Short Answer Questions",
    long: "Long Answer Questions",
    case: "Case-Based Questions",
    picture: "Picture-Based Questions",
    map: "Map-Based Questions"
};

function loadQuestionBank() {
    const request = new XMLHttpRequest();
    request.open("GET", "data/questions.json", true);

    request.onload = function () {
        if (request.status === 0 ||
            (request.status >= 200 && request.status < 300)) {
            try {
                questionBank = JSON.parse(request.responseText);
            } catch (error) {
                console.error("Invalid question database", error);
            }
        }
    };

    request.onerror = function () {
        console.error("Could not load question database.");
    };

    request.send();
}

loadQuestionBank();

function openSection(type) {
    selectedType = type;
    currentIndex = 0;

    document.getElementById("content").innerHTML = `
        <h2>${typeNames[type]}</h2>

        <label for="subjectSelect">Choose Subject</label>
        <select id="subjectSelect" onchange="changeSubject(this.value)">
            <option value="All">All Subjects</option>
            <option value="History">History</option>
            <option value="Geography">Geography</option>
            <option value="Political Science">Political Science</option>
            <option value="Economics">Economics</option>
        </select>

        <div id="questionArea">
            <p>Loading questions...</p>
        </div>
    `;

    showQuestions();
}

function changeSubject(subject) {
    selectedSubject = subject;
    currentIndex = 0;
    showQuestions();
}

function showQuestions() {
    const area = document.getElementById("questionArea");

    if (!questionBank) {
        area.innerHTML = "<p>Question bank is loading. Please try again.</p>";
        return;
    }

    const allQuestions = questionBank.questions[selectedType] || [];

    currentQuestions = allQuestions.filter(q =>
        selectedSubject === "All" || q.subject === selectedSubject
    );

    if (currentQuestions.length === 0) {
        area.innerHTML = `
            <h3>No questions added yet</h3>
            <p>Questions will appear here when the database is populated.</p>
        `;
        return;
    }

    currentIndex = Math.min(currentIndex, currentQuestions.length - 1);
    renderQuestion();
}

function renderQuestion() {
    const q = currentQuestions[currentIndex];
    const area = document.getElementById("questionArea");

    let html = `
        <hr>
        <p>Question ${currentIndex + 1} of ${currentQuestions.length}</p>
        <p><strong>${escapeHTML(q.subject || "")}</strong></p>
        <h3>${escapeHTML(q.question || "")}</h3>
    `;

    if (q.image) {
        html += `<img src="${escapeHTML(q.image)}" alt="Question image" style="max-width:100%">`;
    }

    if (q.options && q.options.length) {
        html += `<div class="options">`;

        q.options.forEach((option, index) => {
            html += `
                <button class="option"
                    onclick="checkAnswer(${index})">
                    ${escapeHTML(option)}
                </button>
            `;
        });

        html += `</div>`;
    }

    html += `
        <div id="answerArea"></div>
        <button onclick="revealAnswer()">Show Answer</button>
        <button onclick="previousQuestion()">Previous</button>
        <button onclick="nextQuestion()">Next</button>
    `;

    area.innerHTML = html;
}

function checkAnswer(index) {
    const q = currentQuestions[currentIndex];
    const correct = Number(q.correctIndex);

    document.getElementById("answerArea").innerHTML =
        index === correct
        ? "<p>Correct answer!</p>"
        : "<p>Incorrect. Try again or reveal the answer.</p>";
}

function revealAnswer() {
    const q = currentQuestions[currentIndex];

    document.getElementById("answerArea").innerHTML = `
        <h3>Answer</h3>
        <p>${escapeHTML(q.answer || "Answer not added yet.")}</p>
        <p>${escapeHTML(q.explanation || "")}</p>
    `;
}

function nextQuestion() {
    if (currentIndex < currentQuestions.length - 1) {
        currentIndex++;
        renderQuestion();
    }
}

function previousQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}
