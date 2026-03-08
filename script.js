//Matshidiso Dibakoane u25227506

// 1. LIST OF DOM REFERENCES FROM THE merch.html FILE FIRST

const fanClubForm = document.querySelector('form');

//name should be longer than 1 char each
const nameInput = document.getElementById('name');

//surname should be longer than 1 char each
const surnameInput = document.getElementById('surname');

//username > 3 characters
const usernameInput = document.getElementById('username');

//Email address contains @ and .
const emailInput = document.getElementById('email');

//Phone number exactly 10 digits
const phoneNumberInput = document.getElementById('phoneNumber');

//Birth date checks for 16 years
const dobInput = document.getElementById('DoB'); 

//Password contains at least one number, one letter and is at least 8 chars long
const passwordInput = document.getElementById('password'); 

//Confirm password matches password
const confirmPasswordInput = document.getElementById('Cpassword'); 

//paragraph where all error messages will be displayed
const errorMessage = document.getElementById('error');

// Specific paragraph elements where errors will be displayed
const nameErrorDisplay = document.getElementById('nameError');
const surnameErrorDisplay = document.getElementById('surnameError');
const usernameErrorDisplay = document.getElementById('usernameError');
const passwordErrorDisplay = document.getElementById('passwordError');
const confirmPasswordErrorDisplay = document.getElementById('confirmPasswordError');
const emailErrorDisplay = document.getElementById('emailError');
const dobErrorDisplay = document.getElementById('dobError');
const phoneNumberErrorDisplay = document.getElementById('phoneNumberError');


// 2. FUNCTIONS FOR DIFFERENT VALIDATIONS REQUIRED

// name
function validateName(errorElement) {
    const name = nameInput.value.trim();
    if (name.length <= 1) {
        errorElement.innerHTML = "Name is too short."; 
        return false;
    }
    return true; 
}

// surname
function validateSurname(errorElement) {
    const surname = surnameInput.value.trim();
    if (surname.length <= 1) {
        errorElement.innerHTML = "Surname is too short."; 
        return false;
    }
    return true;
}

// username
function validateUsername(errorElement) {
    const username = usernameInput.value.trim();
    if (username === '') { 		//optional so it's valid if left empty
        return true;
    }
    if (username.length < 3) {
        errorElement.innerHTML = "Preferred Username must be at least 3 characters long."; 
        return false;
    }
    return true;
}

// email
function validateEmail(errorElement) {
    const email = emailInput.value.trim();
    if (!email.includes('@') || !email.includes('.')) {
        errorElement.innerHTML = "Invalid email address. Email address should contain '@' and '.'";
        return false;
    }
    return true;
}

// phone number
function validatePhoneNumber(errorElement) {
    const phoneNumber = phoneNumberInput.value.trim();
    if (!/^\d{10}$/.test(phoneNumber)) {
        errorElement.innerHTML = "Phone number must contain exactly 10 digits."; 
        return false
    }
    if (/[a-zA-Z]/.test(phoneNumber)){
    	errorElement.innerHTML = "Phone number must contain only numbers."; 
    	return false;
    }
    return true;
}

// Date of birth
function validateDob(errorElement) {
    const dobString = dobInput.value;
    if (!dobString) {
        errorElement.innerHTML = "Date of Birth is required."; 
        return false;
    }
    const dob = new Date(dobString);
    const today = new Date();

    const sixteenYearsAfterDob = new Date(dob);
    sixteenYearsAfterDob.setFullYear(dob.getFullYear() + 16);

    if (sixteenYearsAfterDob > today) {
        errorElement.innerHTML = "You must be at least 16 years old to sign up."; 
        return false;
    }
    return true;
}

// password
function validatePassword(errorElement) {
    const password = passwordInput.value;
    if (password.length < 8) {
        errorElement.innerHTML = "Password is too short (minimum of 8 characters).";
        return false;
    }
    if (!/[a-zA-Z]/.test(password)) {
        errorElement.innerHTML = "Password should contain at least one letter.";
        return false;
    }
    if (!/\d/.test(password)) {
        errorElement.innerHTML = "Password should contain at least one number."; 
        return false;
    }
    return true;
}

// password confirmation
function validateConfirmPassword(errorElement) {
    const password = passwordInput.value;
    const confirmPasswordValue = confirmPasswordInput.value;
    if (password !== confirmPasswordValue) {
        errorElement.innerHTML = "Passwords do not match";
        return false;
    }
    return true;
}

// Validate Preferred Contact Method
function validateContactMethod(errorElement) {
    const selectedValue = contactMethodSelect.value;
    if (selectedValue === "") {
        errorElement.innerHTML = "Please select a preferred contact method."; 
        return false;
    }
    return true;
}


// 3. EVENT LISTENERS

document.addEventListener('DOMContentLoaded', function() {

    // Listener for Name field
    nameInput.addEventListener('blur', function() {
        const isValid = validateName(nameErrorDisplay);
        if (!isValid) {
        	//error set so no need to add it again here
        } else {
            nameErrorDisplay.innerHTML = '';
        }
    });

    // Listener for Surname field
    surnameInput.addEventListener('blur', function() {
        const isValid = validateSurname(surnameErrorDisplay);
        if (!isValid) {

        } else {
            surnameErrorDisplay.innerHTML = ''; 
        }
    });

    // Listener for Username field
    usernameInput.addEventListener('blur', function() {
        const isValid = validateUsername(usernameErrorDisplay);
        if (!isValid) {

        } else {
            usernameErrorDisplay.innerHTML = '';
        }
    });

    // Listener for Email field
    emailInput.addEventListener('blur', function() {
        const isValid = validateEmail(emailErrorDisplay);
        if (!isValid) {

        } else {
            emailErrorDisplay.innerHTML = ''; 
        }
    });

    // Listener for Phone Number field
    phoneNumberInput.addEventListener('blur', function() {
        const isValid = validatePhoneNumber(phoneNumberErrorDisplay);
        if (!isValid) {

        } else {
            phoneNumberErrorDisplay.innerHTML = '';
        }
    });

    // Listener for Date of Birth field
    dobInput.addEventListener('blur', function() {
        const isValid = validateDob(dobErrorDisplay);
        if (!isValid) {

        } else {
            dobErrorDisplay.innerHTML = ''; 
        }
    });

    // Listener for Password field
    passwordInput.addEventListener('blur', function() {
        const isValid = validatePassword(passwordErrorDisplay);
        if (!isValid) {

        } else {
            passwordErrorDisplay.innerHTML = ''; 
        }
    });

    // Listener for Confirm Password field
    confirmPasswordInput.addEventListener('blur', function() {
        const isValid = validateConfirmPassword(confirmPasswordErrorDisplay);
        if (!isValid) {

        } else {
            confirmPasswordErrorDisplay.innerHTML = '';
        }
    });

    
    // Final check on form submission
    fanClubForm.addEventListener('submit', function(event) {
        /*event.preventDefault(); */

        const allErrorDisplays = document.querySelectorAll('.error-message');
        allErrorDisplays.forEach(el => el.innerHTML = ''); 

        let isFormValid = true; // Tracker to track the validity of the form and display the error message

        if (!validateName(nameErrorDisplay)) {
            isFormValid = false;
        }
        if (!validateSurname(surnameErrorDisplay)) {
            isFormValid = false;
        }
        if (!validateUsername(usernameErrorDisplay)) {
            isFormValid = false;
        }
        if (!validateEmail(emailErrorDisplay)) {
            isFormValid = false;
        }
        if (!validatePhoneNumber(phoneNumberErrorDisplay)) {
            isFormValid = false;
        }
        if (!validateDob(dobErrorDisplay)) {
            isFormValid = false;
        }
        if (!validatePassword(passwordErrorDisplay)) {
            isFormValid = false;
        }
        if (!validateConfirmPassword(confirmPasswordErrorDisplay)) {
            isFormValid = false;
        }
        if (!validateContactMethod(contactMethodErrorDisplay)) {
            isFormValid = false;
        }
    });
});