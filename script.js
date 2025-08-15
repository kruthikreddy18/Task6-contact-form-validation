document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form refresh

    let name = document.getElementById("name");
    let email = document.getElementById("email");
    let message = document.getElementById("message");

    let errors = document.querySelectorAll(".error");
    errors.forEach(err => err.textContent = ""); // Clear previous errors
    document.getElementById("successMessage").textContent = "";

    let isValid = true;

    // Name validation
    if (name.value.trim() === "") {
        errors[0].textContent = "Name is required";
        isValid = false;
    }

    // Email validation using regex
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email.value.trim() === "") {
        errors[1].textContent = "Email is required";
        isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
        errors[1].textContent = "Enter a valid email address";
        isValid = false;
    }

    // Message validation
    if (message.value.trim() === "") {
        errors[2].textContent = "Message is required";
        isValid = false;
    }

    // Success message
    if (isValid) {
        document.getElementById("successMessage").textContent = "Form submitted successfully!";
        document.getElementById("contactForm").reset();
    }
});
