const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const submitButton = document.getElementById("contact-submit");
  const formAlert = document.getElementById("form-alert");
  const successCard = document.getElementById("form-success");
  const successStudentName = document.getElementById("success-student-name");
  const courseSelect = document.getElementById("contact-course");

  if (!form || !submitButton || !formAlert || !successCard || !successStudentName || !courseSelect) {
    console.error("The contact form is missing required page elements.");
    return;
  }

  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const phoneInput = document.getElementById("contact-phone");
  const messageInput = document.getElementById("contact-message");
  const privacyCheckbox = document.getElementById("privacy-consent");
  const batchInputs = Array.from(form.querySelectorAll('input[name="preferredBatch"]'));
  const batchError = document.getElementById("contact-batch-error");
  const originalButtonContent = submitButton.innerHTML;

  const requestedCourse = new URLSearchParams(window.location.search).get("course");
  if (requestedCourse) {
    const matchingCourse = Array.from(courseSelect.options).find(
      (option) => option.value === requestedCourse || option.textContent === requestedCourse
    );
    if (matchingCourse) {
      courseSelect.value = matchingCourse.value || matchingCourse.textContent;
    }
  }

  function showAlert(message, type) {
    formAlert.className = `alert alert-${type}`;
    formAlert.textContent = message;
    formAlert.classList.remove("d-none");
  }

  function setFieldError(field, errorElement, message) {
    const isInvalid = !field.validity.valid;
    field.classList.toggle("is-invalid", isInvalid);
    field.classList.toggle("is-valid", !isInvalid);
    field.setAttribute("aria-invalid", String(isInvalid));
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.classList.toggle("d-block", isInvalid);
    }
    return isInvalid;
  }

  function validateForm() {
    let firstInvalidField = null;
    const fields = [
      [nameInput, document.getElementById("contact-name-error"), "Please enter your full name."],
      [emailInput, document.getElementById("contact-email-error"), "Please enter a valid email address."],
      [phoneInput, document.getElementById("contact-phone-error"), "Enter a valid 10-digit phone number."],
      [courseSelect, document.getElementById("contact-course-error"), "Please select a course."],
      [messageInput, document.getElementById("contact-message-error"), "Please write a message (at least 10 characters)."],
      [privacyCheckbox, document.getElementById("privacy-consent-error"), "Please agree to the Privacy Policy to continue."]
    ];

    phoneInput.setCustomValidity(/^\d{10}$/.test(phoneInput.value.trim()) ? "" : "Enter exactly 10 digits.");

    fields.forEach(([field, errorElement, message]) => {
      if (setFieldError(field, errorElement, message) && !firstInvalidField) {
        firstInvalidField = field;
      }
    });

    const hasSelectedBatch = batchInputs.some((input) => input.checked);
    batchInputs.forEach((input) => {
      input.classList.toggle("is-invalid", !hasSelectedBatch);
      input.setAttribute("aria-invalid", String(!hasSelectedBatch));
    });
    batchError.classList.toggle("d-block", !hasSelectedBatch);
    if (!hasSelectedBatch && !firstInvalidField) {
      firstInvalidField = batchInputs[0];
    }

    if (firstInvalidField) {
      firstInvalidField.focus();
      return false;
    }
    return true;
  }

  function clearFormFeedback() {
    form.querySelectorAll(".is-invalid, .is-valid").forEach((field) => {
      field.classList.remove("is-invalid", "is-valid");
      field.removeAttribute("aria-invalid");
    });
    form.querySelectorAll(".invalid-feedback.d-block").forEach((feedback) => {
      feedback.classList.remove("d-block");
    });
  }

  function setSubmitting(isSubmitting) {
    submitButton.disabled = isSubmitting;
    submitButton.setAttribute("aria-busy", String(isSubmitting));
    submitButton.innerHTML = isSubmitting
      ? '<span class="spinner-border spinner-border-sm" aria-hidden="true"></span><span>Sending...</span>'
      : originalButtonContent;
  }

  function saveEnquiry(enquiry) {
    try {
      const savedEnquiries = JSON.parse(localStorage.getItem("skillnestEnquiries") || "[]");
      if (!Array.isArray(savedEnquiries)) {
        throw new Error("Saved enquiry data is not a list.");
      }
      savedEnquiries.push(enquiry);
      localStorage.setItem("skillnestEnquiries", JSON.stringify(savedEnquiries));
    } catch (error) {
      console.warn("The enquiry was sent, but could not be saved in this browser.", error);
    }
  }

  function celebrateSuccess() {
    if (typeof window.confetti === "function") {
      window.confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.65 }
      });
    }
  }

  form.addEventListener("input", (event) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      event.target.classList.remove("is-invalid");
      event.target.removeAttribute("aria-invalid");
      const feedback = event.target.closest(".form-floating")?.querySelector(".invalid-feedback");
      if (feedback) {
        feedback.classList.remove("d-block");
      }
    }
  });

  form.addEventListener("change", (event) => {
    if (event.target === courseSelect || event.target === privacyCheckbox) {
      const errorElement = event.target === courseSelect
        ? document.getElementById("contact-course-error")
        : document.getElementById("privacy-consent-error");
      setFieldError(event.target, errorElement, errorElement.textContent);
    }
    if (event.target instanceof HTMLInputElement && event.target.name === "preferredBatch") {
      batchInputs.forEach((input) => {
        input.classList.remove("is-invalid");
        input.removeAttribute("aria-invalid");
      });
      batchError.classList.remove("d-block");
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    formAlert.classList.add("d-none");
    successCard.hidden = true;

    if (!validateForm()) {
      return;
    }

    if (FORM_ENDPOINT.includes("YOUR_FORM_ID")) {
      showAlert("Demo mode: form endpoint not configured", "info");
      return;
    }

    setSubmitting(true);
    const submittedAt = new Date().toISOString();
    const formData = new FormData(form);
    const enquiry = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json"
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}.`);
      }

      enquiry.submittedAt = submittedAt;
      saveEnquiry(enquiry);
      showAlert("Your enquiry was sent successfully. We will be in touch soon.", "success");
      successStudentName.textContent = String(enquiry.name || "").trim();
      successCard.hidden = false;
      form.reset();
      clearFormFeedback();
      celebrateSuccess();
    } catch (error) {
      console.error("The contact form could not be submitted.", error);
      showAlert("We couldn't send your enquiry right now. Please try again or call us at +91 98765 43210.", "danger");
    } finally {
      setSubmitting(false);
    }
  });
});
