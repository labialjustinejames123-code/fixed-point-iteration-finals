function g(x, method) {
  if (method === "cos") return Math.cos(x);
  if (method === "cubic") return Math.cbrt(x + 1);
  if (method === "exp") return Math.exp(-x);
}

function fixedPointIteration(x0, method, maxIter = 50, tol = 1e-6) {
  let steps = [];
  let x = x0;

  for (let i = 1; i <= maxIter; i++) {
    let xNext = g(x, method);
    let error = Math.abs(xNext - x);

    steps.push({ iteration: i, x, xNext, error });

    if (error < tol) break;

    x = xNext;
  }

  return { root: x, steps };
}

function run() {
  let x0 = parseFloat(document.getElementById("x0").value);
  let method = document.getElementById("method").value;

  let result = fixedPointIteration(x0, method);

  let html = `<h2>Result: ${result.root}</h2>`;

  html += `<table>
    <tr>
      <th>Iter</th>
      <th>x</th>
      <th>xNext</th>
      <th>Error</th>
    </tr>`;

  result.steps.forEach(s => {
    html += `<tr>
      <td>${s.iteration}</td>
      <td>${s.x.toFixed(6)}</td>
      <td>${s.xNext.toFixed(6)}</td>
      <td>${s.error.toFixed(6)}</td>
    </tr>`;
  });

  html += "</table>";

  document.getElementById("output").innerHTML = html;

  drawGraph(result.steps);
}

function drawGraph(steps) {
  let canvas = document.getElementById("graph");
  let ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let padding = 40;
  let maxIter = steps.length;

  let values = steps.map(s => s.xNext);
  let min = Math.min(...values);
  let max = Math.max(...values);


  ctx.strokeStyle = "#2f5d50";
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, 260);
  ctx.lineTo(560, 260);
  ctx.stroke();


  ctx.strokeStyle = "#2ecc71";
  ctx.beginPath();

  steps.forEach((s, i) => {
    let x = padding + (i / maxIter) * 500;
    let y = 260 - ((s.xNext - min) / (max - min)) * 200;

    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);

    ctx.fillStyle = "#2ecc71";
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.stroke();
}