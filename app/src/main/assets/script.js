
const sections = {
    mcq: {
        title: "MCQ Practice",
        description: "Practise multiple-choice questions from all four Social Science subjects."
    },
    short: {
        title: "Short Answer Questions",
        description: "Practise 2–3 mark questions with concise answers."
    },
    long: {
        title: "Long Answer Questions",
        description: "Prepare detailed 4–5 mark examination answers."
    },
    case: {
        title: "Case-Based Questions",
        description: "Read passages and solve competency-based questions."
    },
    picture: {
        title: "Picture-Based Questions",
        description: "Identify and answer questions using pictures."
    },
    map: {
        title: "Map-Based Questions",
        description: "Practise important CBSE map locations and identification."
    }
};

function openSection(section) {
    const selected = sections[section];

    if (!selected) return;

    document.getElementById("content").innerHTML = `
        <h2>${selected.title}</h2>
        <p>${selected.description}</p>
        <p>Question bank coming soon!</p>
    `;

    document.getElementById("content").scrollIntoView({
        behavior: "smooth"
    });
}
