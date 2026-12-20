const form = document.getElementById("registration-form");
const confirmation = document.getElementById("confirmation");
const summary = document.getElementById("summary");
const editButton = document.getElementById("edit-button");

const fields = {
  fullName: { input: document.getElementById("fullName"), error: document.getElementById("name-error") },
  email: { input: document.getElementById("email"), error: document.getElementById("email-error") },
  phone: { input: document.getElementById("phone"), error: document.getElementById("phone-error") },
  studyYear: { input: document.getElementById("studyYear"), error: document.getElementById("year-error") },
  terms: { input: document.getElementById("terms"), error: document.getElementById("terms-error") }
};

function setError(input, errorElement, message) {
  errorElement.textContent = message;
  if (message) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

function validateField(name) {
  const field = fields[name];
  const value = field.input.value.trim();
  let message = "";

  if (name === "fullName" && !value) message = "⚠ Please enter your full name.";
  if (name === "email") {
    if (!value) message = "⚠ Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = "⚠ Enter a valid email address.";
  }
  if (name === "phone") {
    if (!value) message = "⚠ Please enter your phone number.";
    else if (!/^\d{10}$/.test(value)) message = "⚠ Phone number must contain exactly 10 digits.";
  }
  if (name === "studyYear" && !value) message = "⚠ Please select your year of study.";
  if (name === "terms" && !field.input.checked) message = "⚠ You must agree before submitting.";

  setError(field.input, field.error, message);
  return !message;
}

function validateWorkshop() {
  const selected = form.querySelector('input[name="workshop"]:checked');
  const error = document.getElementById("workshop-error");
  error.textContent = selected ? "" : "⚠ Please choose a workshop.";
  return Boolean(selected);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Validate every field so all errors appear together.
  const checks = Object.keys(fields).map(validateField);
  const workshopValid = validateWorkshop();

  if (![...checks, workshopValid].every(Boolean)) {
    const firstInvalid = form.querySelector('[aria-invalid="true"]') ||
      form.querySelector("#workshop-error");
    if (firstInvalid && firstInvalid.focus) firstInvalid.focus();
    return;
  }

  const data = new FormData(form);
  const details = [
    ["Name", data.get("fullName").trim()],
    ["Email", data.get("email").trim()],
    ["Phone", data.get("phone").trim()],
    ["Year", data.get("studyYear")],
    ["Workshop", data.get("workshop")],
    ["Terms", "Agreed"]
  ];

  summary.replaceChildren();
  details.forEach(([label, value]) => {
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    summary.append(dt, dd);
  });

  form.hidden = true;
  confirmation.hidden = false;
  confirmation.focus();
});

Object.entries(fields).forEach(([name, field]) => {
  const eventName = name === "terms" ? "change" : "input";
  field.input.addEventListener(eventName, () => validateField(name));
  if (name === "studyYear") field.input.addEventListener("change", () => validateField(name));
});

form.querySelectorAll('input[name="workshop"]').forEach((radio) => {
  radio.addEventListener("change", validateWorkshop);
});

editButton.addEventListener("click", () => {
  confirmation.hidden = true;
  form.hidden = false;
  document.getElementById("fullName").focus();
});
