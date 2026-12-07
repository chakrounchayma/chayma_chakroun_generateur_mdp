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
  updateStrength(password);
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
// ===== Indicateur de force =====
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

function updateStrength(password) {
  let score = 0;
  if (password.length >= 8 )score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const levels = [
    { text: "Très faible", color: "#d9534f", width: "20%" },
    { text: "Faible", color: "#f0ad4e", width: "40%" },
    { text: "Moyen", color: "#f7d154", width: "60%" },
    { text: "Fort", color: "#5cb85c", width: "80%" },
    { text: "Très fort", color: "#2e9e5b", width: "100%" }
  ];
  const level = levels[Math.max(score - 1, 0)];
  strengthBar.style.width = level.width;
  strengthBar.style.background = level.color;
  strengthText.textContent = "Force : " + level.text;
}

// ===== Événements =====
lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});
generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

// Génère un premier mot de passe au chargement
generatePassword();