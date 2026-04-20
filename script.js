const actionButtons = document.querySelectorAll(".action-btn");
const panelResult = document.getElementById("panelResult");
const fluidValue = document.getElementById("fluidValue");
const wearValue = document.getElementById("wearValue");
const heroFluid = document.getElementById("heroFluid");
const heroWear = document.getElementById("heroWear");

const messages = {
  "Diagnóstico":
    "Diagnóstico autorizado: operação estável. Monitorar desgaste e manter inspeção programada.",
  "Previsão de troca":
    "Previsão autorizada: tendência de substituição preventiva recomendada no próximo ciclo de manutenção.",
  "Tempo de vida útil":
    "Tempo de vida útil autorizado: componente com margem operacional segura, porém com acompanhamento contínuo."
};

actionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    actionButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const label = button.textContent.trim();
    panelResult.textContent =
      messages[label] || "Informação protegida liberada com sucesso.";
  });
});

function animateValue(element, target, speed = 30) {
  if (!element) return;

  let value = 0;
  const timer = setInterval(() => {
    value++;
    element.textContent = `${value}%`;

    if (value >= target) {
      clearInterval(timer);
    }
  }, speed);
}

const demoSequence = [
  ...document.querySelectorAll(".demo-card"),
  ...document.querySelectorAll(".arch-card"),
  document.querySelector(".phone-mockup"),
  document.querySelector(".glasses-mockup"),
  document.querySelector(".apk-card")
].filter(Boolean);

let demoIndex = 0;

function runDemoSequence() {
  demoSequence.forEach((item) => item.classList.remove("demo-highlight"));

  if (demoSequence[demoIndex]) {
    demoSequence[demoIndex].classList.add("demo-highlight");
  }

  demoIndex++;
  if (demoIndex >= demoSequence.length) {
    demoIndex = 0;
  }
}

window.addEventListener("load", () => {
  animateValue(fluidValue, 56, 25);
  animateValue(wearValue, 48, 28);
  animateValue(heroFluid, 56, 22);
  animateValue(heroWear, 48, 26);

  runDemoSequence();
  setInterval(runDemoSequence, 2200);
});