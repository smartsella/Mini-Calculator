let input = document.querySelector("input");

function addVal(elementval) {
  input.value = input.value + elementval;
}

function clearVal() {
  input.value = "";
}

function deletechar() {
  input.value = input.value.slice(0, input.value.length - 1);
}

function equalVal() {
  input.value = eval(input.value);
}
