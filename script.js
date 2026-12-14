const form = document.getElementById("form");

// Show the custom required-details warning for 3 seconds.
let requiredDetailsTimer;
let requiredDetailsAnimation;
function showRequiredDetailsPopup(message = "Please fill all details.") {
    const popup = document.getElementById("requiredDetailsPopup");
    const messageElement = document.getElementById("requiredDetailsMessage");
    const timerBar = document.getElementById("requiredDetailsTimerBar");

    if (!popup || !messageElement || !timerBar) return;

    messageElement.textContent = message;
    popup.setAttribute("aria-hidden", "false");
    popup.classList.add("is-visible");

    clearTimeout(requiredDetailsTimer);
    cancelAnimationFrame(requiredDetailsAnimation);
    timerBar.style.transition = "none";
    timerBar.style.transform = "scaleX(1)";
    // Force the browser to restart the 3-second progress animation.
    void timerBar.offsetWidth;
    timerBar.style.transition = "transform 3s linear";
    timerBar.style.transform = "scaleX(0)";

    requiredDetailsTimer = setTimeout(() => {
        popup.classList.remove("is-visible");
        popup.setAttribute("aria-hidden", "true");
    }, 3000);
}


// Display an email validation popup for exactly 3 seconds.
let emailErrorTimer;
function showEmailError() {
    let popup = document.getElementById("emailErrorPopup");
    if (!popup) {
        popup = document.createElement("div");
        popup.id = "emailErrorPopup";
        popup.setAttribute("role", "alert");
        popup.setAttribute("aria-live", "assertive");
        popup.textContent = "Please Enter the Correct Email ID";

        const style = document.createElement("style");
        style.textContent = `
            #emailErrorPopup {
                position: fixed; top: 24px; left: 50%; transform: translateX(-50%);
                z-index: 100000; width: max-content; max-width: calc(100% - 32px);
                padding: 14px 22px; border-radius: 10px; background: #e53935;
                color: #fff; font: 600 15px/1.4 Arial, sans-serif; text-align: center;
                box-shadow: 0 6px 22px rgba(0,0,0,.22);
                opacity: 0; visibility: hidden; transition: opacity .2s ease;
            }
            #emailErrorPopup.show { opacity: 1; visibility: visible; }
        `;
        document.head.appendChild(style);
        document.body.appendChild(popup);
    }
    popup.classList.add("show");
    clearTimeout(emailErrorTimer);
    emailErrorTimer = setTimeout(() => popup.classList.remove("show"), 3000);
}

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const offer = document.getElementById("offer").value;
    const quantity = document.getElementById("quantity").value;
    const college = document.getElementById("college").value;
    const department = document.getElementById("department").value;

    const otherCollege = document.getElementById("otherCollege").value.trim();
    const otherDepartment = document.getElementById("otherDepartment").value.trim();
    const referredPersonInput = document.getElementById("referredPerson");
    const referredPerson = referredPersonInput.value.trim();

    // Basic required-field validation runs first.
    // An empty email is a missing detail, not an incorrect email.
    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        offer === "" ||
        quantity === "" ||
        college === "" ||
        department === ""
    ) {
        showRequiredDetailsPopup();
        return;
    }

    // Only show the email-specific warning when a non-empty email is incorrect.
    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(email)) {
        showEmailError();
        document.getElementById("email").focus();
        return;
    }

    // College - Others
    if (college === "Others" && otherCollege === "") {
        showRequiredDetailsPopup("Please enter your college name.");
        return;
    }

    // Department - Other
    if (department === "Other" && otherDepartment === "") {
        showRequiredDetailsPopup("Please enter your Branch & Degree.");
        return;
    }

    // Referred person is optional. When provided, require at least 25 characters.
    // Users without a referral can enter NILL.
    if (referredPerson !== "" && referredPerson.length < 25 && referredPerson.toUpperCase() !== "NILL") {
        alert("Refered Person must contain at least 25 characters, or enter NILL.");
        referredPersonInput.focus();
        return;
    }

    // Phone Validation
    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    // Reject repeated numbers
    if (/^(\d)\1{9}$/.test(phone)) {
        alert("Repeated numbers like 1111111111 are not allowed.");
        return;
    }

    // Reject fake numbers
    const fakeNumbers = [
        "1234567890",
        "7345678902",
        "9123456780",
        "1122222222",
        "1222222222",
        "0122222222",
        "8234567891",
        "1234444444",
        "0123456789",
        "9876543210"
    ];

    if (fakeNumbers.includes(phone)) {
        alert("Please enter a genuine mobile number.");
        return;
    }

    // Reject numbers with same digit repeated 8+ times
    const digitCount = {};

    for (const digit of phone) {
        digitCount[digit] = (digitCount[digit] || 0) + 1;
    }

    if (Math.max(...Object.values(digitCount)) >= 8) {
        alert("Please enter a genuine mobile number.");
        return;
    }

    // Save Data
    localStorage.setItem("odrsName", name);
    localStorage.setItem("odrsEmail", email);
    localStorage.setItem("odrsPhone", phone);
    localStorage.setItem("odrsOffer", offer);
    localStorage.setItem("odrsQuantity", quantity);
    localStorage.setItem("odrsReferredPerson", referredPerson || "NILL");

    if (college === "Others") {
        localStorage.setItem("odrsCollege", otherCollege);
    } else {
        localStorage.setItem("odrsCollege", college);
    }

    if (department === "Other") {
        localStorage.setItem("odrsDept", otherDepartment);
    } else {
        localStorage.setItem("odrsDept", department);
    }

    // Redirect
    window.location.href = "/verify-otp";
});


// ==========================
// College Toggle
// ==========================
function toggleCollege() {
    const college = document.getElementById("college");
    const otherGroup = document.getElementById("otherCollegeGroup");
    const otherCollege = document.getElementById("otherCollege");

    if (college.value === "Others") {
        otherGroup.style.display = "block";
        otherCollege.required = true;
    } else {
        otherGroup.style.display = "none";
        otherCollege.required = false;
        otherCollege.value = "";
    }
}


// ==========================
// Department Toggle
// ==========================
function toggleDepartment() {
    const department = document.getElementById("department");
    const otherGroup = document.getElementById("otherDepartmentGroup");
    const otherDepartment = document.getElementById("otherDepartment");

    if (department.value === "Other") {
        otherGroup.style.display = "block";
        otherDepartment.required = true;
    } else {
        otherGroup.style.display = "none";
        otherDepartment.required = false;
        otherDepartment.value = "";
    }
}


// Make functions available to HTML onchange
window.toggleCollege = toggleCollege;
window.toggleDepartment = toggleDepartment;


// Back Button
const backBtn = document.getElementById("backBtn");

if (backBtn) {
    backBtn.addEventListener("click", function () {
        history.back();
    });
}
