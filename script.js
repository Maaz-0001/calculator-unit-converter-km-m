function calc(op) {
  let a = Number(document.getElementById("num1").value);
  let b = Number(document.getElementById("num2").value);
  let res = 0;

  if (isNaN(a) || isNaN(b)) {
    document.getElementById("result").innerText = "Invalid input!";
    return;
  }

  switch (op) {
    case '+':
      res = a + b;
      break;
    case '-':
      res = a - b;
      break;
    case '*':
      res = a * b;
      break;
    case '/':
      if (b === 0) {
        document.getElementById("result").innerText = "Cannot divide by zero!";
        return;
      }
      res = a / b;
      break;
    default:
      document.getElementById("result").innerText = "Invalid operation!";
      return;
  }

  document.getElementById("result").innerText = res;
}











function cal() {

  const val = Number(document.getElementById("num").value);
  const unit = document.getElementById("units").value;
  let ren = 0;
  if (isNaN(val)) {
    document.getElementById("res").innerText = "Invalid input!";
    return;
  }

  if (unit === "km") {
    ren = val / 1000;
  } else if (unit === "m") {
    ren = val * 1000;
  } else {
    document.getElementById("res").innerText = "Invalid unit!";
    return;
  }

  document.getElementById("res").innerText = `${ren}`;
}
