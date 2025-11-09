const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
let input = "";

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      input = "";
      display.value = "";
    } else if (value === "=") {
      try {
        display.value = eval(input);
        input = display.value;
      } catch {
        display.value = "Error";
        input = "";
      }
    } else {
      input += value;
      display.value = input;
    }
  });
});
