const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");


const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const successMessage = document.getElementById("successMessage");


// Email Regex Pattern
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;



form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();


    // Clear previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";


    let isValid = true;



    // Name Validation

    if(nameInput.value.trim() === "") {

        nameError.textContent = "Name is required";
        isValid = false;

    }



    // Email Validation

    else if(!emailPattern.test(emailInput.value.trim())) {

        emailError.textContent = "Enter a valid email address";
        isValid = false;

    }



    // Message Validation

    if(messageInput.value.trim() === "") {

        messageError.textContent = "Message is required";
        isValid = false;

    }

    else if(messageInput.value.trim().length < 10) {

        messageError.textContent = "Message must contain at least 10 characters";
        isValid = false;

    }



    // Success Message

  if(isValid) {

    successMessage.textContent =
    "Form submitted successfully!";

    successMessage.classList.add("success");

    form.reset();

}


});