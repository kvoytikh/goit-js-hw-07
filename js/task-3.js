const input = document.querySelector('#name-input');
const output = document.querySelector('#name-output');

const greetingFunction = () => {
    output.textContent = input.value.trim() === "" ? "Anonymous" : input.value;
}

input.addEventListener("input", greetingFunction);