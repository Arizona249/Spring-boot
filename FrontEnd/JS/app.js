
const inputs = document.querySelectorAll(".container input")
const form = document.querySelector("form");
const errorMessage = document.querySelector(".error-message")
const req = new XMLHttpRequest();


// console.log(inputs)

inputs.forEach((input, index, array) => {
    if (index < 2) {
        input.addEventListener("blur", checkifInputIsValid);
    }
    else {
        array[index - 1].addEventListener("keyup", checkIfPasswordAreSame)
        input.addEventListener("keyup", checkIfPasswordAreSame)

    }
})

//this block sends an ajax request to the server asynchronously to check if the email exists that way the user doesnt have to refresh the page
if (document.documentElement.id === "Register") {
    let emailInput = Array.from(inputs).filter((input) => input.id === "email_input")[0];
    emailInput.addEventListener("blur", () => {
        if (emailInput.checkValidity()) {
            checkDbforUser(emailInput.value, (reqStatus) => {
                console.log(reqStatus, req.response);
                if (reqStatus == 200) {
                    emailInput.setCustomValidity("Invalid input")
                    emailInput.nextElementSibling.textContent = "User Already Exists"
                }
            })
        }
    })
}



//this calls the method that valid the input field and return the error message to the user
function checkifInputIsValid(eventObject, input = null) {
    input = eventObject.target
    if (!input.checkValidity()) {
        checkForPatternMisMatch(input)
    }
}
//this  method is called and it updates the error message returned to the user  
function checkForPatternMisMatch(input) {
    let warning = input.nextElementSibling;

    if (input.type !== "password") {
        warning.textContent = checkEmailPattern(input.value)
        // console.log(warning)
    }
    else {
        warning.textContent = checkPassword(input.value);
        // console.log(warning)
        // }
        // else {
        //     warning.textContent = checkUserName(input.value)
    }

}
function checkEmailPattern(email) {
    if (!/@/.test(email)) {
        return "Email must contain '@' symbol";
        console.log(string)
        // return "Email must contain '@' symbol before the domain name 'gmail.com'"
    }

    else if (!/@[a-zA-Z0-9]+/.test(email)) {
        return "Email should end with a domain'e.g gmail.com'";
        console.log(string);
    }
    else if (/\.[a-zA-z]*[^a-zA-z]+/.test(email)) {
        return "Top level domain 'e.g .com' can only contain letters ";
        console.log(string);
    }
    else {
        return "Email must follow this format johndoe@gmail.com;"
    }

}

function checkPassword(password) {
    // let string=null;
    console.log("entered")
    if (!/\d+/.test(password)) {
        return "Password must contain at least one digit";
        console.log(string)
    }
    else if (!/[a-z]/.test(password)) {
        return "Password must contain at least one lowercase letter";
        console.log(string)
    }
    else if (!/[A-Z]/.test(password)) {
        return "Password must contain at least one uppercase letter";
        console.log(string)
    }
    else if (!/[!@#$%^&*]+/.test(password)) {
        return "Password must contain at least one special character";
        console.log(string)
    }
    else if (password.length < 8) {
        return "Password must contain at least 8 characters";
        // string="Password must contain at least 8 characters";
        console.log(string)
    }
}

//this is for the password fields if both password fields are the same
function checkIfPasswordAreSame(e, input = null) {
    let previousPasswordinput;
    input = e.target;
    if (input.id === "password_input") {
        previousPasswordinput = input.parentElement.nextElementSibling.querySelector("input")
        if (input.value === previousPasswordinput.value) {
            previousPasswordinput.setCustomValidity("")
        }
        else {
            previousPasswordinput.setCustomValidity("Invalid input")
        }
    }
    else {
        previousPasswordinput = input.parentElement.previousElementSibling.querySelector("input")
        if (input.value === previousPasswordinput.value && previousPasswordinput.checkValidity()) {
            input.setCustomValidity("")
            input.nextElementSibling.textContent = "Password do not match"
        }
        else {
            input.setCustomValidity("Invalid input")
        }
    }

}

console.log(form)
form.addEventListener("submit", (e) => {
    e.preventDefault();
    let url = "http://localhost:8080/api/user/register";
    let redirectLocation = "/FrontEnd/Html/login.html"
    let reqBody;
    if (document.documentElement.id !== "Register") {
        url = "http://localhost:8080/api/user/login"
        redirectLocation = "/FrontEnd/Html/index.html"
    }

    req.open("POST", url, true);
    let inputsWithNames = Array.from(inputs).filter((input) => input.name)
    reqBody = { email: inputsWithNames[0].value, passWord: inputsWithNames[1].value }
    //  console.log(reqBody)
    req.setRequestHeader("Content-Type", "application/json")
    reqBody = JSON.stringify(reqBody)
    console.log(reqBody)
    req.send(reqBody)
    req.onreadystatechange = function () {
        if (req.readyState == 4) {
            console.log("Status code: ",req.status)
            if (req.status == 200) {
                console.log(JSON.parse(req.responseText))
                document.body.style.setProperty("--errorMessageColor", "#34c759")
                errorMessage.textContent = JSON.parse(req.responseText).message;
                errorMessage.classList.add("showErrorMessage");
                console.log(req.responseText,this.response)
                setTimeout(() => {
                    window.open("index.html","_blank")
                }, 2000);
            }
            else if(req.status == 401){
                document.body.style.setProperty("--errorMessageColor", "#ff3b3e");
                errorMessage.textContent = JSON.parse(req.responseText).message;
                errorMessage.classList.add("showErrorMessage");
                setTimeout(() => {
                    errorMessage.classList.toggle("showErrorMessage");
                }, 1000);
                console.log(req.responseText, this.response);

                
            }
            else{
                document.body.style.setProperty("--errorMessageColor", "#ff3b3e");
                errorMessage.textContent = JSON.parse(req.responseText).message;
                errorMessage.classList.add("showErrorMessage");
                setTimeout(() => {
                  errorMessage.classList.toggle("showErrorMessage");
                  window.open("register.html", "_blank");

                }, 1000);

        }
    }}
});

function checkDbforUser(email, callback) {
    let status;
    req.open("POST", "http://localhost:8080/api/user/validate", true);
    let reqBody = `{"email":"${email}"}`
    req.setRequestHeader("Content-Type", "application/json")
    console.log(reqBody)
    req.send(reqBody)
    req.onreadystatechange = () => {
        if (req.readyState === 4) {
            status = req.status;
            callback(status, req)

        }

        // console.log(status,req.response);

    }
}



function testingAjax() {
    if (req.readyState === 4) {
        if (req.status === 200) {
            console.log(req.responseText);
        }
        else {
            console.log(req.status)
        }
    }

}