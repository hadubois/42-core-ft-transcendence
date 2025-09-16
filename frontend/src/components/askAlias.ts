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

function isValidAlias(alias: string) {
  const regex = /^[a-zA-Z]{4,24}$/; // cf regex and .test() in js
  return regex.test(alias);
}
