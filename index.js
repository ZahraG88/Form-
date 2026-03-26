const form = document.getElementById("form");
const input = document.querySelectorAll("input,textarea");
const inputRadio = document.querySelectorAll('input[type="radio"]');
const queryTypeInputContainer = document.querySelector(".queryTypeContainer");

const mailInput = document.getElementById("mail__input");
const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const isChecked = [...inputRadio].some((el) => el.checked);

  const radioError = queryTypeInputContainer.querySelector(".errorMessage");
  if (!isChecked) {
    radioError.classList.add("active");
  } else {
    radioError.classList.remove("active");
  }
  input.forEach((el) => {
    if (el.type !== "radio") {
      validatedInputs(el);
    }
  });
});

const validatedInputs = () => {
  input.forEach((inputs) => {
    const container = inputs.closest("div");
    const error = container.querySelector(".errorMessage");
    if (!error) return;

    if (inputs.type === "text" || inputs.tagName === "TEXTAREA") {
      if (!inputs.value.trim()) {
        error.classList.add("active");
      } else {
        error.classList.remove("active");
      }
    } else if (inputs.type === "email") {
      if (!regex.test(mailInput.value)) error.classList.add("active");
      else {
        error.classList.remove("active");
      }
    } else if (inputs.type === "checkbox") {
      if (!inputs.checked) {
        error.classList.add("active");
      } else {
        error.classList.remove("active");
      }
    } else {
      error.classList.remove("active");
    }
  });
};

const inputChecked = () => {
  input.forEach((el) => {
    el.addEventListener("input", () => validatedInputs(el));
  });
};
const radioStyling = () => {
  inputRadio.forEach((el) =>
    el.addEventListener("click", () => {
      document.querySelectorAll("div.active").forEach((div) => {
        div.classList.remove("active");
      });
      el.closest("div").classList.add("active");
    }),
  );
};
inputChecked();
radioStyling();

//mettre à jour les messages d'erreur en temps réel càd lorsqu'on tape, le message d'erreur disparait
//afficher un message de réussite lorsqu'on tout est rempli
//enregistrer les données
