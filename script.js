
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});

// Search services
const serviceSearch = document.getElementById("serviceSearch");

serviceSearch.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    document.querySelectorAll(".service-card").forEach(card => {
        const content = card.textContent.toLowerCase();
        card.style.display = content.includes(searchText) ? "block" : "none";
    });
});

// Load saved requests from browser storage
function getRequests() {
    return JSON.parse(localStorage.getItem("hakiRequests") || "[]");
}

function saveRequests(requests) {
    localStorage.setItem("hakiRequests", JSON.stringify(requests));
}

// Display request history
function displayRequests() {
    const history = document.getElementById("requestHistory");
    const requests = getRequests();

    if (!requests.length) {
        history.innerHTML = "<p>No requests submitted yet.</p>";
        return;
    }

    history.replaceChildren();

    requests.forEach(request => {
        const item = document.createElement("div");
        item.className = "request-item";

        const title = document.createElement("strong");
        title.textContent = request.category;

        const date = document.createElement("p");
        date.textContent = request.date;

        const status = document.createElement("p");
        status.textContent = "Status: " + request.status;

        item.append(title, date, status);
        history.appendChild(item);
    });
}

// Assistance form
const assistanceForm = document.getElementById("assistanceForm");

assistanceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const category = document.getElementById("assistanceType").value;
    const description = document.getElementById("description").value.trim();
    const consent = document.getElementById("consent").checked;
    const message = document.getElementById("assistanceMessage");

    if (!category || !description || !consent) {
        message.textContent = "Please complete the required fields.";
        return;
    }

    const requests = getRequests();

    requests.push({
        name,
        category,
        description,
        date: new Date().toLocaleString(),
        status: "Received"
    });

    saveRequests(requests);

    message.textContent =
        "Your demonstration request has been saved successfully.";

    assistanceForm.reset();
    displayRequests();
});

// Community feedback
const feedbackForm = document.getElementById("feedbackForm");

feedbackForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const feedback = document.getElementById("feedbackMessage").value.trim();
    const response = document.getElementById("feedbackResponse");

    if (!feedback) {
        response.textContent = "Please enter your feedback.";
        return;
    }

    const feedbackList = JSON.parse(
        localStorage.getItem("hakiFeedback") || "[]"
    );

    feedbackList.push({
        message: feedback,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("hakiFeedback", JSON.stringify(feedbackList));

    response.textContent = "Thank you! Your feedback has been saved.";
    feedbackForm.reset();
});

// Initialize dashboard
displayRequests();
