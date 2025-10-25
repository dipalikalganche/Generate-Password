const passwordBox = document.getElementById("password");
const length = 12;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbols = "@#$%^&*(){}|_[]=-<>~";

const allChars = upperCase + lowerCase + number + symbols;

function createPassword() {
  let password = ""; //variable password which is empty
  password += upperCase[Math.floor(Math.random() * upperCase.length)];
  //generating random number from uppercase ,lowercase etc acc to condin
  password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
  password += number[Math.floor(Math.random() * number.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];

  while (length > password.length) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  passwordBox.value = password;
}

function copyPassword() {
  //passwordBox.select();
  //document.execCommand("copy");
  navigator.clipboard.writeText(passwordBox.value);
  alert("Password copied to clipboard");
}
