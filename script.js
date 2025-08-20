function openEnvelope() {
  document.querySelector(".envelope").style.display = "none";
  document.getElementById("letterContent").classList.remove("hidden");
}

function noForgive() {
  let yesBtn = document.getElementById("yesBtn");
  yesBtn.style.transform = "scale(1.5)";
  setTimeout(() => yesBtn.style.transform = "scale(2)", 500);
  setTimeout(() => yesBtn.style.transform = "scale(3)", 1000);
  setTimeout(() => yesBtn.style.transform = "scale(4)", 1500);
  setTimeout(() => yesBtn.style.transform = "scale(6)", 2000);
  setTimeout(() => yesBtn.style.transform = "scale(10)", 2500);
}

function yesForgive() {
  document.getElementById("letterContent").classList.add("hidden");
  document.getElementById("loveContent").classList.remove("hidden");
}

function nextStep() {
  document.getElementById("loveContent").classList.add("hidden");
  document.getElementById("roseContent").classList.remove("hidden");
}

