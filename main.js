import { nPeriods, fastPerformers, equalPerformers} from './npcs.js';

const chartContainer = document.querySelector("#myplot");
const fastPerformersScenario = fastPerformers();
const equalPerformersScenario = equalPerformers();
let chosenScenario = equalPerformersScenario;
let i = 0;
let paused = false;
let intervalId = null;
function makeChart(history, i) {
  const data = Array.from(history[i], (steps, index) => ({steps: steps, index: index}));
  const n20 = history[20].filter((({steps}) => steps == 100)).length;
  const newChart = Plot.plot({
    marks: [
      Plot.dot(data, {x: "index", y: "steps"}),
      i >= 20 ? Plot.text([`Após 20 anos (tempo ideal para chegar ao topo da carreira segundo Esther Dweck), ${n20} de 600 funcionários chegaram lá`], {frameAnchor: "middle"}) : null
    ],
    x: {
      //axis: null,
      label: `Ano ${i + 1}`,
      tickSize: 0,
      tickFormat: () => "",
      line: false,
    },
    y: {label: "Número de steps", domain: [0, nPeriods], ticks: d3.ticks(0, nPeriods, 10)},
    marginLeft: 40,
    marginBottom: 30,
  });
  return newChart;
}
let chart = makeChart(chosenScenario, i);
chartContainer.append(chart);
function showChart(history, i) {
  const newChart = makeChart(history, i);
  chart.replaceWith(newChart);
  chart = newChart;
}
function next() {
  if (i < nPeriods) {
    i++;
    showChart(chosenScenario, i);
  } else {
    pauseAnimation();
  }
}
function prev() {
  if (i > 0) {
    i--;
    showChart(chosenScenario, i);
  } else {
    pauseAnimation();
  }
}
function startAnimation() {
  if (intervalId) {clearInterval(intervalId);};
  intervalId = setInterval(() => {
    if (!paused) {next();};
  }, 200);
}
function pauseAnimation() {
  paused = true;
}
function resumeAnimation() {
  paused = false;
}
const rewindBtn = document.getElementById("rewind");
const advanceBtn = document.getElementById("advance");
const pauseBtn = document.getElementById("pause");
const resumeBtn = document.getElementById("resume");
const resetBtn = document.getElementById("reset");

advanceBtn.onclick = () => { next(); pauseAnimation(); };
rewindBtn.onclick = () => { prev(); pauseAnimation(); };
pauseBtn.onclick = pauseAnimation;
resumeBtn.onclick = resumeAnimation;
resetBtn.onclick = () => {i = 0; showChart(chosenScenario, i); resumeAnimation();};

const fastBtn = document.getElementById("fast");
const equalBtn = document.getElementById("equal");
fastBtn.onclick = () => { chosenScenario = fastPerformersScenario; showChart(chosenScenario, i);};
equalBtn.onclick = () => { chosenScenario = equalPerformersScenario; showChart(chosenScenario, i);};

startAnimation();
