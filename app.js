const input = document.querySelector("input");
const buttons = document.querySelectorAll(".btn");

// Button Clicks
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    let value = button.innerText;

    if (value === "C") {
      input.value = "";
    }

    else if (value === "CE") {
      input.value = input.value.slice(0, -1);
    }

    else if (value === "=") {
      try {
        let expression = input.value.replace(/X/g, "*");
        input.value = eval(expression);
      } catch {
        input.value = "Error";
      }
    }

    else {
      input.value += value;
    }
  });
});

// Keyboard Support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  // Numbers & Operators
  if (
    (key >= "0" && key <= "9") ||
    key === "+" ||
    key === "-" ||
    key === "*" ||
    key === "/" ||
    key === "." ||
    key === "%"
  ) {
    input.value += key;
  }

  // Enter = Calculate
  else if (key === "Enter") {
    try {
      let expression = input.value.replace(/X/g, "*");
      input.value = eval(expression);
    } catch {
      input.value = "Error";
    }
  }

  // Backspace = Delete Last
  else if (key === "Backspace") {
    input.value = input.value.slice(0, -1);
  }

  // Escape = Clear All
  else if (key === "Escape") {
    input.value = "";
  }
});