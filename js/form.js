document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.getElementById("contactForm");
  const successMessage = document.getElementById("success-message");
  const loadingSpinner = document.querySelector(".loading-spinner");
  const submitBtn = document.getElementById("submitBtn");
  const btnText = document.querySelector(".btn-text");

  function showSuccessMessage() {
    successMessage.classList.remove("hidden");
    successMessage.style.opacity = "1";
    loadingSpinner.classList.add("hidden");
    btnText.style.visibility = "visible";
    submitBtn.disabled = false;

    setTimeout(() => {
      successMessage.style.opacity = "0";
      setTimeout(() => {
        successMessage.classList.add("hidden");
      }, 500);
    }, 5000);
  }

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!validateAllFields()) return;

    loadingSpinner.classList.remove("hidden");
    btnText.style.visibility = "hidden";
    submitBtn.disabled = true;

    const formData = new FormData(contactForm);
    formData.append("_captcha", "true");
    formData.append("_template", "table");

    fetch("https://formsubmit.co/ajax/isaben0406@gmail.com", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    })
      .then((response) => {
        if (response.ok) return response.json();
        throw new Error("Network error");
      })
      .then(() => {
        showSuccessMessage();
        contactForm.reset();
      })
      .catch((error) => {
        console.error("Error:", error);
        showError("There was a problem sending your message.");
      });
  });

  // Validación completa del formulario
  function validateAllFields() {
    let isValid = true;

    // Verificación del honeypot
    const honeypot = contactForm.querySelector('input[name="_honey"]');
    if (honeypot && honeypot.value.trim() !== "") {
      console.warn("Spam detected: honeypot filled.");
      return false;
    }

    const fields = contactForm.querySelectorAll("input, textarea");
    fields.forEach((field) => {
      if (!validateField(field)) isValid = false;
    });

    return isValid;
  }

  function validateField(field) {
    const errorElement = document.getElementById(`${field.id}-error`);
    if (errorElement) errorElement.textContent = "";

    if (field.required && !field.value.trim()) {
      if (errorElement) errorElement.textContent = "This field is required";
      return false;
    }

    if (field.type === "email" && !isValidEmail(field.value)) {
      if (errorElement) errorElement.textContent = "Invalid email address";
      return false;
    }

    if (field.id === "fullName" && !/^[a-zA-Z ]+$/.test(field.value)) {
      if (errorElement) errorElement.textContent = "Only letters and spaces";
      return false;
    }

    if (field.id !== "email" && containsLinks(field.value)) {
      if (errorElement) errorElement.textContent = "Full URLs are not allowed";
      return false;
    }

    return true;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function containsLinks(text) {
    if (!text) return false;

    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    const emails = text.match(emailRegex) || [];

    let cleanText = text;
    emails.forEach((email) => {
      cleanText = cleanText.replace(email, "");
    });

    const urlRegex = /https?:\/\/[^\s]+|www\.[^\s]+/gi;
    return urlRegex.test(cleanText);
  }

  function showError(message) {
    const errorElement = document.createElement("div");
    errorElement.className = "form-error";
    errorElement.textContent = message;
    errorElement.style.color = "#ff4444";
    errorElement.style.marginTop = "10px";
    errorElement.style.textAlign = "center";

    contactForm.appendChild(errorElement);
    setTimeout(() => errorElement.remove(), 5000);

    loadingSpinner.classList.add("hidden");
    btnText.style.visibility = "visible";
    submitBtn.disabled = false;
  }

  contactForm.addEventListener("input", function (e) {
    validateField(e.target);
  });
});
