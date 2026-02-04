function calc(op) {
  let a = Number(document.getElementById("num1").value);
  let b = Number(document.getElementById("num2").value);
  let res = 0;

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
      res = a / b;
      break;
  }

  document.getElementById("result").innerText = res;
}











function cal() {

  const val = Number(document.getElementById("num").value);
  const unit = document.getElementById("units").value;

  if (unit === "km") {
    ren = val / 1000;    
  } else if (unit === "m") {
    ren = val * 1000;
  }
  
  document.getElementById("res").innerText = `${ren}`;
}
