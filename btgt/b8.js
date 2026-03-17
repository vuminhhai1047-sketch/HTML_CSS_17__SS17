let textarea = document.getElementById("draftText");
let clearBtn = document.getElementById("clearBtn");

let savedDraft = localStorage.getItem("draft");

if (savedDraft) {
    textarea.value = savedDraft;
}

textarea.addEventListener("input", () => {
    localStorage.setItem("draft", textarea.value);
});

clearBtn.addEventListener("click", () => {
    localStorage.removeItem("draft");
    textarea.value = "";
});