 const convertBtn = document.getElementById("convert-btn");
const numberInput = document.getElementById("number");
const output = document.getElementById("output");

function convertToRoman(num) {
  const romanNumerals = [
    { value: 1000, symbol: "M" },
    { value: 900,  symbol: "CM" },
    { value: 500,  symbol: "D" },
    { value: 400,  symbol: "CD" },
    { value: 100,  symbol: "C" },
    { value: 90,   symbol: "XC" },
    { value: 50,   symbol: "L" },
    { value: 40,   symbol: "XL" },
    { value: 10,   symbol: "X" },
    { value: 9,    symbol: "IX" },
    { value: 5,    symbol: "V" },
    { value: 4,    symbol: "IV" },
    { value: 1,    symbol: "I" }
  ];

  let result = "";
  for (let i = 0; i < romanNumerals.length; i++) {
    while (num >= romanNumerals[i].value) {
      result += romanNumerals[i].symbol;
      num -= romanNumerals[i].value;
    }
  }
  return result;
}
convertBtn.addEventListener("click", () => {
  const value = numberInput.value.trim();
  const number = parseInt(value);

  output.style.visibility = "visible";

  function clearOutput() {
    output.style.backgroundColor = "#ffcccc"; 
    output.style.border = "3px solid #ff0000";
  }

  if (!value || isNaN(number)) {
    output.textContent = "Please enter a valid number.";
    clearOutput();
  } else if (number < 1) {
    output.textContent = "Please enter a number greater than or equal to 1.";
    clearOutput();
  } else if (number > 3999) {
    output.textContent = "Please enter a number less than or equal to 3999.";
    clearOutput();}
    else{
    output.textContent = ` ${convertToRoman(number)}`
     output.style.backgroundColor = "#9bffcb"
    output.style.border = "3px solid #008b1c";
    
  }
 
});
 numberInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    convertBtn.click();
    event.preventDefault(); 
  }
  });