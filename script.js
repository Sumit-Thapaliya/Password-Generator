
const passwordEl = document.getElementById("password");
const copyBtn = document.getElementById("copy");
const lowercaseEl = document.getElementById("lowercase");
const uppercaseEl = document.getElementById("uppercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");
const lengthEl = document.getElementById("length");
const generateBtn = document.getElementById("generate");


const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+-={}[]|:;<>,.?/~`";


function generatePassword() {
    let length = parseInt(lengthEl.value);
    let chars = "";

    if (lowercaseEl.checked) chars += lowerChars;
    if (uppercaseEl.checked) chars += upperChars;
    if (numbersEl.checked) chars += numberChars;
    if (symbolsEl.checked) chars += symbolChars;

    if (!chars) {
        passwordEl.value = "";
        alert("Select at least one character type!");
        return;
    }

    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordEl.value = password;
}

copyBtn.addEventListener("click", () => {
    if (!passwordEl.value) return alert("Nothing to copy!");
    navigator.clipboard.writeText(passwordEl.value)
        .then(() => alert("Password copied to clipboard!"))
        .catch(err => alert(`Failed to copy password: ${err}`));
});


generateBtn.addEventListener("click", generatePassword);
