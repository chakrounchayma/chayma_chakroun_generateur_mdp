// ===== Récupération des éléments du DOM =====
const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const feedback = document.getElementById("feedback");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const uppercaseBox = document.getElementById("uppercase");
const lowercaseBox = document.getElementById("lowercase");
const numbersBox = document.getElementById("numbers");
const symbolsBox = document.getElementById("symbols");
const generateBtn = document.getElementById("generateBtn");

// ===== Jeux de caractères =====
const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{};:,.<>?";

// ===== Affichage du message de retour =====
function showFeedback(message, isError = false) {
  feedback.textContent = message;
  feedback.style.color = isError ? "#d9534f" : "#2e9e5b";
  setTimeout(() => {
    feedback.textContent = "";
  }, 2000);
}

// ===== Génération du mot de passe =====
function generatePassword() {
  let characters = "";
  if (uppercaseBox.checked) characters += UPPERCASE;
  if (lowercaseBox.checked) characters += LOWERCASE;
  if (numbersBox.checked) characters += NUMBERS;
  if (symbolsBox.checked) characters += SYMBOLS;

  // Validation : au moins un critère doit être choisi
  if (characters === "") {
    showFeedback("Choisissez au moins un critère !", true);
    return;
  }

  const length = Number(lengthSlider.value);
  let password = "";
  for (let i = 0; i < length; i++) {
    const index = Math.floor(Math.random() * characters.length);
    password += characters[index];
  }

  passwordInput.value = password;
}

// ===== Copie dans le presse-papier =====
async function copyPassword() {
  if (passwordInput.value === "") {
    showFeedback("Générez d'abord un mot de passe !", true);
    return;
  }
  try {
    await navigator.clipboard.writeText(passwordInput.value);
    showFeedback("Mot de passe copié ✔");
  } catch (error) {
    showFeedback("Erreur lors de la copie", true);
  }
}

// ===== Événements =====
lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});
generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

// Génère un premier mot de passe au chargement
generatePassword();