
/* LAB WORK 11 — CONTACT FORM */
/* LAB WORK 12 — SKILL PROGRESS MODULE */


/* =========================
   LAB WORK 11: CONTACT FORM
   ========================= */

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    const submitButton = document.getElementById("submit-button");
    const clearButton = document.getElementById("clear-button");
    const resultBox = document.getElementById("form-result");
    const submittedData = document.getElementById("submitted-data");
    const averageRating = document.getElementById("average-rating");

    const fields = {
        firstName: document.getElementById("first-name"),
        lastName: document.getElementById("last-name"),
        email: document.getElementById("email"),
        phone: document.getElementById("phone"),
        address: document.getElementById("address"),
        designRating: document.getElementById("rating-design"),
        contentRating: document.getElementById("rating-content"),
        usabilityRating: document.getElementById("rating-usability")
    };

    const errorIds = {
        firstName: "first-name-error",
        lastName: "last-name-error",
        email: "email-error",
        phone: "phone-error",
        address: "address-error",
        designRating: "rating-design-error",
        contentRating: "rating-content-error",
        usabilityRating: "rating-usability-error"
    };

    function setFieldError(fieldName, message) {
        const field = fields[fieldName];
        const errorElement = document.getElementById(errorIds[fieldName]);

        errorElement.textContent = message;
        field.classList.toggle("invalid", Boolean(message));
        field.classList.toggle("valid", !message && field.value.trim() !== "");
        field.setAttribute("aria-invalid", message ? "true" : "false");
    }

    function formatLithuanianPhone(value) {
        let digits = value.replace(/\D/g, "");

        if (digits.startsWith("370")) digits = digits.slice(3);
        if (digits.startsWith("0")) digits = digits.slice(1);

        digits = digits.slice(0, 8);

        if (digits.length === 0) return "";
        if (digits.length <= 3) return "+370 " + digits;

        return "+370 " + digits.slice(0, 3) + " " + digits.slice(3);
    }

    function validateField(fieldName) {
        const value = fields[fieldName].value.trim();
        let error = "";

        if (!value) {
            error = "This field is required.";
        }
        else if (fieldName === "firstName" || fieldName === "lastName") {
            if (!/^\p{L}+$/u.test(value)) {
                error = "Use letters only.";
            }
        }
        else if (fieldName === "email") {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

            if (!emailPattern.test(value)) {
                error = "Enter a valid email address.";
            }
        }
        else if (fieldName === "phone") {
            if (!/^\+370 6\d{2} \d{5}$/.test(value)) {
                error = "Enter a Lithuanian mobile number: +370 6xx xxxxx.";
            }
        }
        else if (
            ["designRating", "contentRating", "usabilityRating"].includes(fieldName)
        ) {
            const rating = Number(value);

            if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
                error = "Enter a whole number from 1 to 10.";
            }
        }

        setFieldError(fieldName, error);

        return error === "";
    }

    function validateForm() {
        const allValid = Object.keys(fields).every(validateField);

        submitButton.disabled = !allValid;

        return allValid;
    }

    Object.entries(fields).forEach(([fieldName, field]) => {
        field.addEventListener("input", () => {
            if (fieldName === "phone") {
                field.value = formatLithuanianPhone(field.value);
            }

            validateField(fieldName);

            const allValid = Object.keys(fields).every((name) => {
                if (!fields[name].value.trim()) return false;
                return validateField(name);
            });

            submitButton.disabled = !allValid;
        });

        field.addEventListener("blur", () => {
            validateField(fieldName);
        });
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!validateForm()) return;

        const formData = {
            firstName: fields.firstName.value.trim(),
            lastName: fields.lastName.value.trim(),
            email: fields.email.value.trim(),
            phone: fields.phone.value.trim(),
            address: fields.address.value.trim(),
            designRating: Number(fields.designRating.value),
            contentRating: Number(fields.contentRating.value),
            usabilityRating: Number(fields.usabilityRating.value)
        };

        console.log("Contact form data:", formData);

        submittedData.textContent =
            "First name: " + formData.firstName + "\n" +
            "Last name: " + formData.lastName + "\n" +
            "Email: " + formData.email + "\n" +
            "Phone number: " + formData.phone + "\n" +
            "Address: " + formData.address + "\n" +
            "Visual design: " + formData.designRating + "\n" +
            "Content quality: " + formData.contentRating + "\n" +
            "Ease of use: " + formData.usabilityRating;

        const average = (
            formData.designRating +
            formData.contentRating +
            formData.usabilityRating
        ) / 3;

        averageRating.textContent =
            formData.firstName + " " + formData.lastName +
            ": " + average.toFixed(2) + " / 10";

        resultBox.hidden = false;
    });

    clearButton.addEventListener("click", () => {
        contactForm.reset();

        Object.keys(fields).forEach((fieldName) => {
            setFieldError(fieldName, "");
            fields[fieldName].classList.remove("valid", "invalid");
            fields[fieldName].removeAttribute("aria-invalid");
        });

        resultBox.hidden = true;
        submittedData.textContent = "";
        averageRating.textContent = "";
        submitButton.disabled = true;
    });

    submitButton.disabled = true;
}


/* =========================
   LAB WORK 12: SKILL PROGRESS
   ========================= */

const skillStorageKey = "sabirCVSkillsLW12";

const initialSkills = [
    {
        id: 1,
        name: "Python Basics",
        description: "Programming fundamentals and basic syntax.",
        status: "Completed",
        xp: 80
    },
    {
        id: 2,
        name: "HTML",
        description: "Creating and structuring web pages.",
        status: "Completed",
        xp: 40
    },
    {
        id: 3,
        name: "Git & GitHub",
        description: "Basic version control and repositories.",
        status: "Completed",
        xp: 20
    },
    {
        id: 4,
        name: "CSS",
        description: "Styling, layouts and responsive design.",
        status: "In Progress",
        xp: 60
    },
    {
        id: 5,
        name: "C++",
        description: "Programming and data structures.",
        status: "In Progress",
        xp: 40
    },
    {
        id: 6,
        name: "SQL",
        description: "Database design and SQL queries.",
        status: "Planned",
        xp: 40
    },
    {
        id: 7,
        name: "MATLAB",
        description: "Mathematical calculations and simulations.",
        status: "Planned",
        xp: 30
    },
    {
        id: 8,
        name: "Machine Learning",
        description: "Introduction to machine learning concepts.",
        status: "Planned",
        xp: 40
    }
];

const validStatuses = ["Planned", "In Progress", "Completed"];

let skills = loadSkills();


function loadSkills() {
    try {
        const savedSkills = localStorage.getItem(skillStorageKey);

        if (!savedSkills) {
            return initialSkills.map((skill) => ({ ...skill }));
        }

        const parsedSkills = JSON.parse(savedSkills);

        if (
            !Array.isArray(parsedSkills) ||
            parsedSkills.length !== initialSkills.length
        ) {
            return initialSkills.map((skill) => ({ ...skill }));
        }

        return initialSkills.map((initialSkill) => {
            const savedSkill = parsedSkills.find(
                (item) => item.id === initialSkill.id
            );

            return {
                ...initialSkill,
                status: savedSkill &&
                    validStatuses.includes(savedSkill.status)
                    ? savedSkill.status
                    : initialSkill.status
            };
        });

    } catch (error) {
        console.warn("Could not load saved skill statuses.", error);

        return initialSkills.map((skill) => ({ ...skill }));
    }
}


function saveSkills() {
    localStorage.setItem(skillStorageKey, JSON.stringify(skills));
}


function createSkillCard(skill) {
    const card = document.createElement("article");
    card.className = "skill-card";

    const top = document.createElement("div");
    top.className = "skill-card-top";

    const title = document.createElement("h4");
    title.textContent = skill.name;

    const xp = document.createElement("span");
    xp.className = "xp-badge";
    xp.textContent = skill.xp + " XP";

    top.append(title, xp);

    const description = document.createElement("p");
    description.textContent = skill.description;

    const status = document.createElement("span");
    status.className = "skill-status " + getStatusClass(skill.status);
    status.textContent = skill.status;

    const label = document.createElement("label");
    label.className = "visually-hidden";
    label.textContent = "Change status for " + skill.name;

    const select = document.createElement("select");
    select.setAttribute("aria-label", "Change status for " + skill.name);

    validStatuses.forEach((statusName) => {
        const option = document.createElement("option");

        option.value = statusName;
        option.textContent = statusName;
        option.selected = statusName === skill.status;

        select.appendChild(option);
    });

    select.addEventListener("change", () => {
        updateSkillStatus(skill.id, select.value);
    });

    card.append(top, description, status, select);

    return card;
}


function getStatusClass(status) {
    if (status === "Completed") return "completed-status";
    if (status === "In Progress") return "progress-status";

    return "planned-status";
}


function renderSkillCards() {
    const columns = {
        "Completed": document.getElementById("completed-list"),
        "In Progress": document.getElementById("progress-list"),
        "Planned": document.getElementById("planned-list")
    };

    Object.values(columns).forEach((column) => {
        if (column) column.replaceChildren();
    });

    skills.forEach((skill) => {
        const column = columns[skill.status];

        if (column) {
            column.appendChild(createSkillCard(skill));
        }
    });

    document.getElementById("completed-count").textContent =
        skills.filter((skill) => skill.status === "Completed").length +
        " Skills";

    document.getElementById("progress-count").textContent =
        skills.filter((skill) => skill.status === "In Progress").length +
        " Skills";

    document.getElementById("planned-count").textContent =
        skills.filter((skill) => skill.status === "Planned").length +
        " Skills";
}


function getLevelInfo(totalXP) {
    if (totalXP >= 300) {
        return {
            level: 4,
            rank: "Professional",
            start: 300,
            next: 300
        };
    }

    if (totalXP >= 150) {
        return {
            level: 3,
            rank: "Specialist",
            start: 150,
            next: 300
        };
    }

    if (totalXP >= 50) {
        return {
            level: 2,
            rank: "Trainee",
            start: 50,
            next: 150
        };
    }

    return {
        level: 1,
        rank: "Beginner",
        start: 0,
        next: 50
    };
}


function updateExperienceProgress() {
    const completedSkills = skills.filter(
        (skill) => skill.status === "Completed"
    );

    const totalXP = completedSkills.reduce(
        (sum, skill) => sum + skill.xp,
        0
    );

    const levelInfo = getLevelInfo(totalXP);

    const progress = levelInfo.level === 4
        ? 100
        : Math.max(
            0,
            Math.min(
                100,
                ((totalXP - levelInfo.start) /
                (levelInfo.next - levelInfo.start)) * 100
            )
        );

    document.getElementById("total-xp").textContent = totalXP;

    document.getElementById("level-rank").textContent =
        "Level " + levelInfo.level + " — " + levelInfo.rank;

    document.querySelectorAll(".level-table tbody tr").forEach((row) => {
        row.classList.toggle(
            "current-level",
            Number(row.dataset.level) === levelInfo.level
        );
    });

    document.getElementById("xp-progress-fill").style.width =
        progress + "%";

    const progressBar = document.querySelector(".xp-progress");

    progressBar.setAttribute(
        "aria-valuenow",
        String(Math.round(progress))
    );

    progressBar.setAttribute("aria-valuemax", "100");

    if (levelInfo.level === 4) {
        document.getElementById("xp-note").textContent =
            totalXP + " XP — maximum level progress reached.";
    } else {
        document.getElementById("xp-note").textContent =
            (totalXP - levelInfo.start) +
            " / " +
            (levelInfo.next - levelInfo.start) +
            " XP progress to Level " +
            (levelInfo.level + 1) +
            ".";
    }
}


function updateSkillStatistics() {
    const total = skills.length;

    const completed = skills.filter(
        (skill) => skill.status === "Completed"
    ).length;

    const percentage = total === 0
        ? 0
        : (completed / total) * 100;

    document.getElementById("total-skills").textContent = total;

    document.getElementById("completed-skills").textContent = completed;

    document.getElementById("completion-rate").textContent =
        percentage.toFixed(1).replace(/\.0$/, "") + "%";
}


function updateSkillStatus(skillId, newStatus) {
    if (!validStatuses.includes(newStatus)) return;

    const skill = skills.find((item) => item.id === skillId);

    if (!skill) return;

    skill.status = newStatus;

    saveSkills();

    refreshSkillModule();
}


function refreshSkillModule() {
    renderSkillCards();
    updateExperienceProgress();
    updateSkillStatistics();
}


if (document.getElementById("kanban-board")) {
    refreshSkillModule();
}
