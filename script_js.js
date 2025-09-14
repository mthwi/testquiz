const questions = [
    {
        question: "Wofür steht HTML?",
        answers: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language"],
        correct: 1
    },
    {
        question: "Womit gestaltet man Webseiten optisch?",
        answers: ["Java", "CSS", "C++"],
        correct: 1
    },
    {
        question: "Was macht JavaScript?",
        answers: ["Webseiten strukturieren", "Webseiten gestalten", "Webseiten interaktiv machen"],
        correct: 2
    }
];
let current = 0, score = 0;
function showQuestion() {
    const quiz = document.getElementById('quiz');
    quiz.innerHTML = '';
    if (current < questions.length) {
        const q = questions[current];
        const qElem = document.createElement('div');
        qElem.innerHTML = `<p><b>${q.question}</b></p>`;
        q.answers.forEach((a, i) => {
            qElem.innerHTML += `<label><input name="answer" type="radio" value="${i}"> ${a}</label>`;
        });
        quiz.appendChild(qElem);
    } else {
        document.getElementById('result').innerText = `Fertig! Dein Score: ${score} von ${questions.length}`;
        document.getElementById('next').style.display = "none";
        quiz.innerHTML = '';
    }
}
function nextQuestion() {
    const radios = document.getElementsByName('answer');
    let selected = null;
    for (const r of radios) if (r.checked) selected = Number(r.value);
    if (selected === null) {
        alert('Bitte eine Antwort auswählen!');
        return;
    }
    if (selected === questions[current].correct) score++;
    current++;
    showQuestion();
}
window.onload = showQuestion;