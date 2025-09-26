document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("feedbackForm");
    const successMessage = document.getElementById("successMessage");
  
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // Prevent actual form submission
  
      // Show success message with animation
      successMessage.classList.remove("d-none");
      successMessage.classList.add("fade-in");
  
      // Reset form fields
      form.reset();
  
      // Hide the message after 4 seconds
      setTimeout(() => {
        successMessage.classList.add("fade-out");
        setTimeout(() => {
          successMessage.classList.add("d-none");
          successMessage.classList.remove("fade-in", "fade-out");
        }, 500);
      }, 4000);
    });
  });
  