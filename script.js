let input = document.getElementById("input");
let inputVal;
let opVal = "";

let inputBtns = document.querySelectorAll(".input-btn");
inputBtns.forEach(b => {
    b.addEventListener("click", () => {
        input.value += b.innerText;
    });
});

let clrBtn = document.querySelector(".clr");
clrBtn.addEventListener("click", () => {
    input.value = "";
    inputVal = "";
});

let delBtn = document.querySelector(".del");
delBtn.addEventListener("click", () => {
    input.value = input.value.slice(0, -1);
});

let opBtns = document.querySelectorAll(".op");
opBtns.forEach(opBtn => {
    opBtn.addEventListener("click", () => {
        inputVal = Number(input.value);
        opVal = opBtn.innerText;
        input.value = "";
    });
});

let minusBtn = document.querySelector(".min");
minusBtn.addEventListener("click", () => {
    input.value = -input.value;
});

let sqrtBtn = document.querySelector(".sqrt");
sqrtBtn.addEventListener("click", () => {
    input.value = Math.sqrt(input.value);
});

let eqBtn = document.querySelector(".eql");
eqBtn.addEventListener("click", () => {
    if (opVal == "+") {
        input.value = inputVal + Number(input.value);
    } else if (opVal == "-") {
        input.value = inputVal - Number(input.value);
    } else if (opVal == "÷") {
        input.value = inputVal / Number(input.value);
    } else if (opVal == "X") {
        input.value = inputVal * Number(input.value);
    }
});

// handling double input of decimal point
let decBtn = document.querySelector(".dec");
decBtn.addEventListener("click", () => {
    if (!String(input.value).includes(".")) input.value += decBtn.innerText;
});
