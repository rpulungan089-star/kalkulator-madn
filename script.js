const display = document.getElementById("display");
const historyBox = document.getElementById("history");

let memory = 0;

/* Suara tombol */
const clickSound = new Audio(
  "https://www.soundjay.com/buttons/sounds/button-16.mp3"
);

function playSound(){
  clickSound.currentTime = 0;
  clickSound.play();
}

function appendValue(value){

  playSound();

  if(display.value === "0" && value !== "."){
    display.value = value;
  }else{
    display.value += value;
  }
}

function clearDisplay(){

  playSound();

  display.value = "0";
}

function deleteLast(){

  playSound();

  display.value = display.value.slice(0,-1);

  if(display.value === ""){
    display.value = "0";
  }
}

function calculate(){

  playSound();

  try{

    let expression = display.value;

    // Persen
    expression = expression.replace(/%/g,"/100");

    let result = eval(expression);

    if(isNaN(result) || result === undefined){
      display.value = "Error";
      return;
    }

    // Animasi hasil
    display.classList.add("animate");

    setTimeout(()=>{
      display.classList.remove("animate");
    },300);

    // Tambah history
    addHistory(expression + " = " + result);

    display.value = result;

  }catch{

    display.value = "Error";
  }
}

function squareRoot(){

  playSound();

  try{

    let result = Math.sqrt(eval(display.value));

    display.value = result;

  }catch{

    display.value = "Error";
  }
}

function addHistory(text){

  if(historyBox.innerHTML === "Belum ada riwayat"){
    historyBox.innerHTML = "";
  }

  let item = document.createElement("div");

  item.textContent = text;

  historyBox.prepend(item);
}

/* MEMORY */
function memoryAdd(){

  playSound();

  memory += Number(display.value);
}

function memorySubtract(){

  playSound();

  memory -= Number(display.value);
}

/* DARK LIGHT MODE */
function toggleTheme(){

  playSound();

  document.body.classList.toggle("light");
}

/* KEYBOARD SUPPORT */
document.addEventListener("keydown", function(event){

  const key = event.key;

  if("0123456789+-*/.".includes(key)){
    appendValue(key);
  }

  else if(key === "Enter"){
    calculate();
  }

  else if(key === "Backspace"){
    deleteLast();
  }

  else if(key === "Escape"){
    clearDisplay();
  }
});