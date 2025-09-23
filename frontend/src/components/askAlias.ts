import { Game, setAlias } from "../pages/game.js";

export function askAlias(): string | Promise<string> {
  const isLogged = false;
  const username = "Harif";

  if (isLogged) {
    return username;
  }
  return new Promise((resolve) => {
    document.getElementById("container")!.innerHTML = `
            <label for="aliasInput">Please choose an alias before:</label>
            <div>
                <input id="aliasInput" type="text" placeholder="ex: jembeCookMaster "/>
                <button id="submitBtn">submit</button>
            </div>
            <p style="color: grey; font-style: italic;" id="errorMsg"> Aliases must be only characters and 4-24 lenght.
        `;

    const aliasInput = document.getElementById(
      "aliasInput"
    ) as HTMLInputElement;
    const submitBtn = document.getElementById("submitBtn") as HTMLButtonElement;

    if (submitBtn && aliasInput) {
      submitBtn.addEventListener("click", () => {
        const newAlias = aliasInput.value;
        aliasInput.value = "";

        // TODO valider l'input avec DB??
        if (isValidAlias(newAlias)) {
          submitBtn.disabled = true;
          resolve(newAlias);
        } else {
          aliasInput.style.borderColor = "red";
          setTimeout(() => {
            aliasInput.style.borderColor = "";
          }, 300);
        }
      });
    }
  });
}

export function setupAliasFormListener() {
  const startBtn = document.getElementById("startGameBtn");
  if (!startBtn) {
    return;
  }

  startBtn.addEventListener("click", () => {
    const aliasJ1Input = document.getElementById(
      "aliasJ1"
    ) as HTMLInputElement | null;
    const aliasJ2Input = document.getElementById(
      "aliasJ2"
    ) as HTMLInputElement | null;
    if (!aliasJ1Input || !aliasJ2Input) {
      return;
    }
    const aliasJ1 = aliasJ1Input.value.trim();
    const aliasJ2 = aliasJ2Input.value.trim();
    if (!isValidAlias(aliasJ1) || !isValidAlias(aliasJ2)) {
      alert("Les pseudos doivent comporter entre 4 et 24 lettres uniquement.");
      return;
    }
    setAlias(aliasJ1, aliasJ2);

    const appElement = document.getElementById("app");
    if (appElement) {
      appElement.innerHTML = Game();
      setupAliasFormListener();
    }
  });
}

function isValidAlias(alias: string) {
  const regex = /^[a-zA-Z]{4,24}$/; // cf regex and .test() in js
  return regex.test(alias);
}
