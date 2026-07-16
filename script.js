const form = document.getElementById("multiStepForm");
const progressFill = document.getElementById("progressFill");
const steps = Array.from(document.querySelectorAll(".step-item"));
const panels = Array.from(document.querySelectorAll(".step-panel"));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const summaryBox = document.getElementById("summaryBox");

let currentStep = 1;

function updateUI() {
  panels.forEach((panel, index) => {
    const isActive = index + 1 === currentStep;
    panel.classList.toggle("active", isActive);
  });

  steps.forEach((step, index) => {
    const stepNumber = index + 1;
    step.classList.toggle("active", stepNumber === currentStep);
    step.classList.toggle("completed", stepNumber < currentStep);
  });

  const progressPercent = ((currentStep - 1) / (panels.length - 1)) * 100;
  progressFill.style.width = `${Number.isFinite(progressPercent) ? progressPercent : 0}%`;

  prevBtn.disabled = currentStep === 1;
  nextBtn.textContent = currentStep === panels.length ? "Submit" : "Next";
}

function validateCurrentStep() {
  const activePanel = panels[currentStep - 1];
  const requiredFields = activePanel.querySelectorAll("[required]");

  for (const field of requiredFields) {
    if (!field.value.trim()) {
      field.classList.add("invalid");
      field.focus();
      return false;
    }

    field.classList.remove("invalid");
  }

  return true;
}

function buildSummary() {
  const data = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    city: document.getElementById("city").value.trim(),
    plan: document.querySelector('input[name="plan"]:checked')?.value || "Not selected"
  };

  summaryBox.innerHTML = `
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Phone:</strong> ${data.phone}</p>
    <p><strong>City:</strong> ${data.city}</p>
    <p><strong>Plan:</strong> ${data.plan}</p>
  `;
}

prevBtn.addEventListener("click", () => {
  if (currentStep > 1) {
    currentStep -= 1;
    updateUI();
  }
});

nextBtn.addEventListener("click", () => {
  if (!validateCurrentStep()) {
    return;
  }

  if (currentStep < panels.length) {
    currentStep += 1;
    if (currentStep === panels.length) {
      buildSummary();
    }
    updateUI();
    return;
  }

  form.innerHTML = `
    <div class="success">
      <h2>Thanks for signing up!</h2>
      <p>Your application has been received successfully.</p>
    </div>
  `;
});

form.addEventListener("input", (event) => {
  if (event.target.classList.contains("invalid") && event.target.value.trim()) {
    event.target.classList.remove("invalid");
  }
});

updateUI();
