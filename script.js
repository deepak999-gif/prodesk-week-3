const factBtn = document.getElementById("factBtn");
const factContainer = document.getElementById("factContainer");
const loading = document.getElementById("loading");

const form = document.getElementById("noteForm");
const userNote = document.getElementById("userNote");
const message = document.getElementById("message");

/*
    XSS Sanitization
*/
function sanitizeInput(text) {
    const div = document.createElement("div");
    div.innerText = text;
    return div.innerHTML;
}

/*
    Fetch Cat Fact
*/
async function getCatFact() {

    loading.classList.remove("hidden");

    try {

        const response = await fetch(
            "https://catfact.ninja/fact"
        );

        if (!response.ok) {
            throw new Error("Network error");
        }

        const data = await response.json();

        if (!data || !data.fact) {
            factContainer.textContent = "No data found";
            return;
        }

        factContainer.textContent = data.fact;

        console.log(
            "[Analytics] User interacted with Random Cat Fact Generator"
        );

    } catch (error) {

        factContainer.textContent =
            "Unable to load cat fact. Please check your internet connection.";

        console.error(error);

    } finally {

        loading.classList.add("hidden");
    }
}

factBtn.addEventListener("click", getCatFact);

/*
    Form Validation
*/
form.addEventListener("submit", (event) => {

    event.preventDefault();

    const value = userNote.value.trim();

    userNote.classList.remove("error");

    if (value === "") {

        userNote.classList.add("error");

        message.textContent =
            "Please enter a valid note.";

        return;
    }

    const safeValue = sanitizeInput(value);

    localStorage.setItem(
        "catFactNote",
        safeValue
    );

    message.textContent =
        "Note saved successfully.";

    console.log(
        "[Analytics] User interacted with Random Cat Fact Generator"
    );
});