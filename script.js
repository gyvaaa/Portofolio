function openProject(id) {
    const title = [
        "Project 1 – Web Portfolio",
        "Project 2 – UI/UX Case Study"
    ];

    const desc = [
        "This is a modern portfolio website built with HTML, CSS, JS.",
        "This UI/UX case study focuses on redesigning a finance app."
    ];

    document.getElementById("projectTitle").innerText = title[id - 1];
    document.getElementById("projectDesc").innerText = desc[id - 1];

    document.getElementById("projectModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("projectModal").style.display = "none";
}

const toggleBtn = document.getElementById("darkModeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        toggleBtn.textContent = "☀️";
    } else {
        toggleBtn.textContent = "🌙";
    }
});
