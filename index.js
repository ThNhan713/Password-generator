const letters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
]; // Length: 52

const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]; // Length: 10

const specialChars = [
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
]; // Length: 29
let length = 15;
let includesNumbers = true;
let includesSpecial = true;
let password = "";

let password1El = document.getElementById("password-1");
let password2El = document.getElementById("password-2");

let generateButton = document.getElementById("generate-button");

generateButton.addEventListener("click", () => {
  let allowedCharacters = [...letters];
  let ceilingNumber = 52;
  if (includesNumbers) {
    allowedCharacters.push(...numbers);
    ceilingNumber += 10;
  }
  if (includesSpecial) {
    allowedCharacters.push(...specialChars);
    ceilingNumber += 29;
  }

  for (let i = 0; i < length; i++) {
    password += allowedCharacters[Math.floor(Math.random() * ceilingNumber)];
  }

  password1El.textContent = password;
  password = "";

  for (let i = 0; i < length; i++) {
    password += allowedCharacters[Math.floor(Math.random() * ceilingNumber)];
  }

  password2El.textContent = password;
  password = "";
});

let lengthInput = document.getElementById("length-el");
let errorMessage = document.getElementById("error-message");

const min_length = 8;
const max_length = 64;

lengthInput.addEventListener("keyup", () => {
  const inputValue = parseInt(lengthInput.value);
  const isValid = inputValue >= min_length && inputValue <= max_length;
  if (isValid) {
    errorMessage.textContent = "";
    length = inputValue;
    generateButton.disabled = false;
  } else {
    errorMessage.textContent =
      "Please enter a password length betwenn 8 and 64";
    generateButton.disabled = true;
    length = 15;
  }
});

let numberCheckbox = document.getElementById("includes-number");
let specialCheckbox = document.getElementById("includes-special");

numberCheckbox.addEventListener("change", () => {
  includesNumbers = includesNumbers ? false : true;
});

specialCheckbox.addEventListener("change", () => {
  includesSpecial = includesSpecial ? false : true;
});
