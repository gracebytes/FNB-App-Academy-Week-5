const inputBox = document.getElementById("inputBox");
let total = " ";

function opp(x) {
  total += x;
  inputBox.value = total;
}

function equal() {
  inputBox.value = eval(total);
  total = "";
}

function clears() {
  total = "";
  inputBox.value = Number(0);
}

