
/* MONTHLY / YEARLY PRICING */

const billingToggle = document.getElementById("billingToggle");
const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");
const cards = document.querySelectorAll(".price-card");

let isYearly = false;

function updatePricing() {
    cards.forEach(card => {
        const amount = card.querySelector(".amount");
        const note = card.querySelector(".billing-note");

        const monthly = Number(card.dataset.monthly);
        const yearly = Number(card.dataset.yearly);
        const annual = Number(card.dataset.annual);

        amount.style.opacity = "0";

        setTimeout(() => {
            amount.textContent = (isYearly ? yearly : monthly)
                .toLocaleString("en-IN");

            note.textContent = isYearly
                ? `₹${annual.toLocaleString("en-IN")} billed annually`
                : "Billed monthly";

            amount.style.opacity = "1";
        }, 150);
    });

    billingToggle.classList.toggle("yearly", isYearly);
    billingToggle.setAttribute("aria-pressed", String(isYearly));

    monthlyLabel.classList.toggle("active-label", !isYearly);
    yearlyLabel.classList.toggle("active-label", isYearly);
}

billingToggle.addEventListener("click", () => {
    isYearly = !isYearly;
    updatePricing();
});


/* MOBILE NAVIGATION */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});


/* CONTACT FORM - OPENS EMAIL APPLICATION */

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    const subject = encodeURIComponent("Aurevia Website Enquiry");
    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
        `mailto:hello@aurevia.example?subject=${subject}&body=${body}`;
});


/* CHAT WIDGET */

const chatWindow = document.getElementById("chatWindow");
const chatLauncher = document.getElementById("chatLauncher");
const closeChat = document.getElementById("closeChat");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");

chatLauncher.addEventListener("click", () => {
    chatWindow.hidden = !chatWindow.hidden;
});

closeChat.addEventListener("click", () => {
    chatWindow.hidden = true;
});

function addMessage(message, className) {
    const div = document.createElement("div");
    div.className = className;
    div.textContent = message;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getReply(message) {
    const text = message.toLowerCase();

    if (text.includes("plan") || text.includes("price")) {
        return "We offer Starter at ₹199, Professional at ₹399 and Premium at ₹799 per month. You can also explore yearly billing in the Pricing section.";
    }

    if (text.includes("feature")) {
        return "Aurevia showcases flexible plans, an organized workspace, modern design and a simple user experience. Visit our Features section to learn more.";
    }

    if (text.includes("contact") || text.includes("email")) {
        return "You can reach us through the Contact section on this page. The contact form opens your email application.";
    }

    if (text.includes("year")) {
        return "Yearly billing offers a lower equivalent monthly price. Switch to Yearly in the Pricing section to see the details.";
    }

    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! Welcome to Aurevia. How can I help you explore our website?";
    }

    return "Thanks for your message! I'm a demo assistant. Please visit our FAQ or Contact section for more information.";
}

function sendChatMessage(message) {
    const cleanMessage = message.trim();

    if (!cleanMessage) return;

    addMessage(cleanMessage, "user-message");

    setTimeout(() => {
        addMessage(getReply(cleanMessage), "bot-message");
    }, 450);
}

chatForm.addEventListener("submit", event => {
    event.preventDefault();
    sendChatMessage(chatInput.value);
    chatInput.value = "";
});

document.querySelectorAll(".quick-questions button").forEach(button => {
    button.addEventListener("click", () => {
        sendChatMessage(button.dataset.question);
    });
});
