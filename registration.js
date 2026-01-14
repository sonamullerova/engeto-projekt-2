// KONTROLA SHODY HESEL VE FORMULÁŘI

const password = document.getElementById("password");
const passwordRepeat = document.getElementById("passwordRepeat");

/**
 * Porovnání hodnot políček s hesly
 * Nastavení stylu rámečku dle shody/neshody
 */
const passwordCheck = () => {
  const passwordValue = password.value;
  const repeatPasswordValue = passwordRepeat.value;

  // Reset stylů, pokud jsou políčka prázdná
  if (!passwordValue || !repeatPasswordValue) {
    password.style.border = "";
    passwordRepeat.style.border = "";
    return;
  }

  // Nastaví zelený rámeček, pokud se hesla shodují a červený rámeček, pokud se neshodují
  if (passwordValue === repeatPasswordValue) {
    password.style.border = "1px solid green";
    passwordRepeat.style.border = "1px solid green";
  } else {
    password.style.border = "1px solid red";
    passwordRepeat.style.border = "1px solid red";
  }
};

/**
 * Přidání posluchače události pro kontrolu shody hesel
 */
password.addEventListener("input", passwordCheck);
passwordRepeat.addEventListener("input", passwordCheck);
