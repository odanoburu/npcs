/*
  TODO: use https://github.com/MikeMcl/big.js/

  - não é preciso incluir reajustes reais, pois eles não afetam a
  promoção em si (o tamanho do step é reajustado também, então o
  mesmo número de steps é distribuído)

  - incluir funções
*/

const stepValue = 294.15;
const n = 600;
export const nPeriods = 100;
const maxSteps = 100;
const baseValue = 23111.96;
const maxStepsPerPeriod = 4;

function stepsAvailable(steps) {
  let massaSalarial = baseValue * n;
  for (const nSteps of steps) {
    massaSalarial += nSteps * stepValue;
  }
  return Math.floor((massaSalarial * 0.01) / stepValue);
}

export function fastPerformers() {
  let steps = new Float64Array(n).fill(0);
  const historicSteps = new Array(nPeriods);
  historicSteps[0] = steps;
  for (let p = 1; p <= nPeriods; p++) {
    steps = new Float64Array(steps);
    let stepsToDistribute = stepsAvailable(steps);
    let i = 0;
    while (stepsToDistribute > 0 && i < n) {
      let nSteps = steps[i];
      if (nSteps < maxSteps) {
        const stepsGiven = Math.min(maxStepsPerPeriod, maxSteps - nSteps);
        steps[i] += stepsGiven;
        stepsToDistribute -= stepsGiven;
      }
      i++;
    }
    historicSteps[p] = steps;
  }
  return historicSteps;
}

export function equalPerformers() {
  let steps = new Float64Array(n).fill(0);
  const historicSteps = new Array(nPeriods);
  historicSteps[0] = steps;
  let i = 0;
  let maxxed = 0;
  for (let p = 1; p <= nPeriods; p++) {
    steps = new Float64Array(steps);
    let stepsToDistribute = stepsAvailable(steps);
    while (stepsToDistribute > 0 && maxxed < n) {
      let nSteps = steps[i % n];
      if (nSteps < maxSteps) {
        steps[i % n] += 1;
        stepsToDistribute -= 1;
      } else {
        maxxed += 1;
      }
      i++;
    }
    historicSteps[p] = steps;
  }
  return historicSteps;
}
