// ===== Footer Year =====
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

// ===== Daily Science Facts =====
const scienceFacts = [
  "Water can boil and freeze at the same time under certain conditions (triple point).",
  "Bananas are berries, but strawberries are not.",
  "Sharks existed before trees.",
  "Your stomach gets a new lining every 3 to 4 days.",
  "Octopuses have three hearts.",
  "The Eiffel Tower can be 15 cm taller in the summer due to heat expansion.",
  "Honey never spoils — jars thousands of years old are still edible.",
  "Sloths can hold their breath longer than dolphins.",
  "Neutron stars are so dense that a sugar-cube-sized piece weighs billions of tons.",
  "Some metals, like potassium, explode on contact with water."
];
function loadScienceFact() {
  const factBox = document.getElementById("science-fact");
  if (factBox) {
    const dayIndex = new Date().getDate() % scienceFacts.length;
    factBox.textContent = scienceFacts[dayIndex];
  }
}
loadScienceFact();

// ===== Periodic Table Search =====
const elements = [
  { name: "Hydrogen", symbol: "H", number: 1 },
  { name: "Helium", symbol: "He", number: 2 },
  { name: "Lithium", symbol: "Li", number: 3 },
  { name: "Beryllium", symbol: "Be", number: 4 },
  { name: "Boron", symbol: "B", number: 5 },
  { name: "Carbon", symbol: "C", number: 6 },
  { name: "Nitrogen", symbol: "N", number: 7 },
  { name: "Oxygen", symbol: "O", number: 8 },
  { name: "Fluorine", symbol: "F", number: 9 },
  { name: "Neon", symbol: "Ne", number: 10 },
  { name: "Sodium", symbol: "Na", number: 11 },
  { name: "Magnesium", symbol: "Mg", number: 12 },
  { name: "Aluminium", symbol: "Al", number: 13 },
  { name: "Silicon", symbol: "Si", number: 14 },
  { name: "Phosphorus", symbol: "P", number: 15 },
  { name: "Sulfur", symbol: "S", number: 16 },
  { name: "Chlorine", symbol: "Cl", number: 17 },
  { name: "Argon", symbol: "Ar", number: 18 },
  { name: "Potassium", symbol: "K", number: 19 },
  { name: "Calcium", symbol: "Ca", number: 20 },
  { name: "Scandium", symbol: "Sc", number: 21 },
  { name: "Titanium", symbol: "Ti", number: 22 },
  { name: "Vanadium", symbol: "V", number: 23 },
  { name: "Chromium", symbol: "Cr", number: 24 },
  { name: "Manganese", symbol: "Mn", number: 25 },
  { name: "Iron", symbol: "Fe", number: 26 },
  { name: "Cobalt", symbol: "Co", number: 27 },
  { name: "Nickel", symbol: "Ni", number: 28 },
  { name: "Copper", symbol: "Cu", number: 29 },
  { name: "Zinc", symbol: "Zn", number: 30 },
  { name: "Gallium", symbol: "Ga", number: 31 },
  { name: "Germanium", symbol: "Ge", number: 32 },
  { name: "Arsenic", symbol: "As", number: 33 },
  { name: "Selenium", symbol: "Se", number: 34 },
  { name: "Bromine", symbol: "Br", number: 35 },
  { name: "Krypton", symbol: "Kr", number: 36 },
  { name: "Rubidium", symbol: "Rb", number: 37 },
  { name: "Strontium", symbol: "Sr", number: 38 },
  { name: "Yttrium", symbol: "Y", number: 39 },
  { name: "Zirconium", symbol: "Zr", number: 40 },
  { name: "Niobium", symbol: "Nb", number: 41 },
  { name: "Molybdenum", symbol: "Mo", number: 42 },
  { name: "Technetium", symbol: "Tc", number: 43 },
  { name: "Ruthenium", symbol: "Ru", number: 44 },
  { name: "Rhodium", symbol: "Rh", number: 45 },
  { name: "Palladium", symbol: "Pd", number: 46 },
  { name: "Silver", symbol: "Ag", number: 47 },
  { name: "Cadmium", symbol: "Cd", number: 48 },
  { name: "Indium", symbol: "In", number: 49 },
  { name: "Tin", symbol: "Sn", number: 50 },
  { name: "Antimony", symbol: "Sb", number: 51 },
  { name: "Tellurium", symbol: "Te", number: 52 },
  { name: "Iodine", symbol: "I", number: 53 },
  { name: "Xenon", symbol: "Xe", number: 54 },
  { name: "Caesium", symbol: "Cs", number: 55 },
  { name: "Barium", symbol: "Ba", number: 56 },
  { name: "Lanthanum", symbol: "La", number: 57 },
  { name: "Cerium", symbol: "Ce", number: 58 },
  { name: "Praseodymium", symbol: "Pr", number: 59 },
  { name: "Neodymium", symbol: "Nd", number: 60 },
  { name: "Promethium", symbol: "Pm", number: 61 },
  { name: "Samarium", symbol: "Sm", number: 62 },
  { name: "Europium", symbol: "Eu", number: 63 },
  { name: "Gadolinium", symbol: "Gd", number: 64 },
  { name: "Terbium", symbol: "Tb", number: 65 },
  { name: "Dysprosium", symbol: "Dy", number: 66 },
  { name: "Holmium", symbol: "Ho", number: 67 },
  { name: "Erbium", symbol: "Er", number: 68 },
  { name: "Thulium", symbol: "Tm", number: 69 },
  { name: "Ytterbium", symbol: "Yb", number: 70 },
  { name: "Lutetium", symbol: "Lu", number: 71 },
  { name: "Hafnium", symbol: "Hf", number: 72 },
  { name: "Tantalum", symbol: "Ta", number: 73 },
  { name: "Tungsten", symbol: "W", number: 74 },
  { name: "Rhenium", symbol: "Re", number: 75 },
  { name: "Osmium", symbol: "Os", number: 76 },
  { name: "Iridium", symbol: "Ir", number: 77 },
  { name: "Platinum", symbol: "Pt", number: 78 },
  { name: "Gold", symbol: "Au", number: 79 },
  { name: "Mercury", symbol: "Hg", number: 80 },
  { name: "Thallium", symbol: "Tl", number: 81 },
  { name: "Lead", symbol: "Pb", number: 82 },
  { name: "Bismuth", symbol: "Bi", number: 83 },
  { name: "Polonium", symbol: "Po", number: 84 },
  { name: "Astatine", symbol: "At", number: 85 },
  { name: "Radon", symbol: "Rn", number: 86 },
  { name: "Francium", symbol: "Fr", number: 87 },
  { name: "Radium", symbol: "Ra", number: 88 },
  { name: "Actinium", symbol: "Ac", number: 89 },
  { name: "Thorium", symbol: "Th", number: 90 },
  { name: "Protactinium", symbol: "Pa", number: 91 },
  { name: "Uranium", symbol: "U", number: 92 },
  { name: "Neptunium", symbol: "Np", number: 93 },
  { name: "Plutonium", symbol: "Pu", number: 94 },
  { name: "Americium", symbol: "Am", number: 95 },
  { name: "Curium", symbol: "Cm", number: 96 },
  { name: "Berkelium", symbol: "Bk", number: 97 },
  { name: "Californium", symbol: "Cf", number: 98 },
  { name: "Einsteinium", symbol: "Es", number: 99 },
  { name: "Fermium", symbol: "Fm", number: 100 },
  { name: "Mendelevium", symbol: "Md", number: 101 },
  { name: "Nobelium", symbol: "No", number: 102 },
  { name: "Lawrencium", symbol: "Lr", number: 103 },
  { name: "Rutherfordium", symbol: "Rf", number: 104 },
  { name: "Dubnium", symbol: "Db", number: 105 },
  { name: "Seaborgium", symbol: "Sg", number: 106 },
  { name: "Bohrium", symbol: "Bh", number: 107 },
  { name: "Hassium", symbol: "Hs", number: 108 },
  { name: "Meitnerium", symbol: "Mt", number: 109 },
  { name: "Darmstadtium", symbol: "Ds", number: 110 },
  { name: "Roentgenium", symbol: "Rg", number: 111 },
  { name: "Copernicium", symbol: "Cn", number: 112 },
  { name: "Nihonium", symbol: "Nh", number: 113 },
  { name: "Flerovium", symbol: "Fl", number: 114 },
  { name: "Moscovium", symbol: "Mc", number: 115 },
  { name: "Livermorium", symbol: "Lv", number: 116 },
  { name: "Tennessine", symbol: "Ts", number: 117 },
  { name: "Oganesson", symbol: "Og", number: 118 }
];

const searchInput = document.getElementById("element-search");
if (searchInput) {
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const resultBox = document.getElementById("element-result");
    if (!value) {
      resultBox.textContent = "";
      return;
    }
    const match = elements.find(
      el =>
        el.name.toLowerCase() === value ||
        el.symbol.toLowerCase() === value
    );
    resultBox.textContent = match
      ? `${match.name} (${match.symbol}), Atomic #${match.number}`
      : "No element found.";
  });
}

// ===== Math: Basic Calculator =====
function basicCalc() {
  const a = parseFloat(document.getElementById("calc-a").value);
  const b = parseFloat(document.getElementById("calc-b").value);
  const op = document.getElementById("calc-op").value;
  const resultBox = document.getElementById("calc-result");
  if (isNaN(a) || isNaN(b)) {
    resultBox.textContent = "Enter two numbers.";
    return;
  }
  let result;
  switch (op) {
    case "+": result = a + b; break;
    case "-": result = a - b; break;
    case "*": result = a * b; break;
    case "/": result = b !== 0 ? a / b : "Error (÷0)"; break;
  }
  resultBox.textContent = "Result: " + result;
}

// ===== Math: Rectangle =====
function rectangleCalc() {
  const w = parseFloat(document.getElementById("rect-w").value);
  const h = parseFloat(document.getElementById("rect-h").value);
  const resultBox = document.getElementById("rect-result");
  if (isNaN(w) || isNaN(h)) {
    resultBox.textContent = "Enter valid width & height.";
    return;
  }
  const area = w * h;
  const perimeter = 2 * (w + h);
  resultBox.textContent = `Area: ${area}, Perimeter: ${perimeter}`;
}

// ===== Math: Circle =====
function circleCalc() {
  const r = parseFloat(document.getElementById("circle-r").value);
  const resultBox = document.getElementById("circle-result");
  if (isNaN(r)) {
    resultBox.textContent = "Enter valid radius.";
    return;
  }
  const area = Math.PI * r * r;
  const circ = 2 * Math.PI * r;
  resultBox.textContent = `Area: ${area.toFixed(2)}, Circumference: ${circ.toFixed(2)}`;
}

// ===== Math: Percentage =====
function percentCalc() {
  const part = parseFloat(document.getElementById("perc-part").value);
  const whole = parseFloat(document.getElementById("perc-whole").value);
  const resultBox = document.getElementById("perc-result");
  if (isNaN(part) || isNaN(whole) || whole === 0) {
    resultBox.textContent = "Enter valid numbers.";
    return;
  }
  const perc = (part / whole) * 100;
  resultBox.textContent = `${perc.toFixed(2)}%`;
}

// ===== BMI Calculator =====
function bmiCalc() {
  const weight = parseFloat(document.getElementById("bmi-weight").value);
  const height = parseFloat(document.getElementById("bmi-height").value);
  const resultBox = document.getElementById("bmi-result");
  if (isNaN(weight) || isNaN(height) || height <= 0) {
    resultBox.textContent = "Enter valid values.";
    return;
  }
  const bmi = weight / Math.pow(height / 100, 2);
  let category;
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 24.9) category = "Normal weight";
  else if (bmi < 29.9) category = "Overweight";
  else category = "Obese";
  resultBox.textContent = `BMI: ${bmi.toFixed(2)} (${category})`;
}
