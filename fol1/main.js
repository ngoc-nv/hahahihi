const excuse = ["dfsdfsdf", "fsdfsdfsdf", "erwersdfsdf"];

export function getExcuse(index) {
  return excuse[index] || "no found";
}

function generateExcuse() {
  const index = Math.floor(Math.random() * excuse.length);
  document.getElementById("excuse").innerText = getExcuse(index);
}

// Only attach DOM listeners when running in a browser
if (typeof document !== "undefined") {
  document
    .getElementById("generateBtn")
    .addEventListener("click", generateExcuse);
}
//
//
