let inputElement = document.getElementById("inputBox");

let button = document.querySelector(".name-button");

let output = document.querySelector(".output");

function clicked() {
  let inputValue = inputElement.value.trim();
  if (inputValue === "") {
    output.textContent = "Please enter your name.";
  } else {
    output.textContent = "Hello, " + inputValue;
    console.log(output.textContent);
  }
}

button.addEventListener("click", clicked);
