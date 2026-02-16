function createFlower(x, y) {

  const sizes = [90, 120, 160, 220 ];
  const size = sizes[Math.floor(Math.random() * sizes.length)];

  const colors = [
    ["#7b1e3a", "#d7263d"],
    ["#c44536", "#ff6f61"],
  ];

  const color = colors[Math.floor(Math.random() * colors.length)];

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");

  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.style.position = "absolute";
  svg.style.left = x - size/2 + "px";
  svg.style.top = y - size/2 + "px";
  svg.style.pointerEvents = "none";
  svg.style.filter = `drop-shadow(0 0 20px ${color[1]})`;

  if (Math.random() > 0.6) {
    svg.style.filter += " blur(1.5px)";
  }

  const defs = document.createElementNS(svgNS, "defs");
  const gradient = document.createElementNS(svgNS, "radialGradient");
  const gradId = "grad" + Math.random();
  gradient.setAttribute("id", gradId);

  const stop1 = document.createElementNS(svgNS, "stop");
  stop1.setAttribute("offset", "0%");
  stop1.setAttribute("stop-color", color[0]);

  const stop2 = document.createElementNS(svgNS, "stop");
  stop2.setAttribute("offset", "100%");
  stop2.setAttribute("stop-color", color[1]);

  gradient.appendChild(stop1);
  gradient.appendChild(stop2);
  defs.appendChild(gradient);
  svg.appendChild(defs);

  const petal = document.createElementNS(svgNS, "path");

  const petals = 6;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2.5;

  let path = "";

  for (let i = 0; i < petals; i++) {
    const angle = (i * 2 * Math.PI) / petals;

    const randomFactor = 0.85 + Math.random() * 0.3;

    const x1 = cx + radius * randomFactor * Math.cos(angle);
    const y1 = cy + radius * randomFactor * Math.sin(angle);

    const x2 = cx + (radius * 0.5) * Math.cos(angle + Math.PI / petals);
    const y2 = cy + (radius * 0.5) * Math.sin(angle + Math.PI / petals);

    path += `M ${cx} ${cy} Q ${x1} ${y1} ${x2} ${y2} `;
  }

  petal.setAttribute("d", path);
  petal.setAttribute("fill", `url(#${gradId})`);
  svg.appendChild(petal);

  // Centro con líneas finas
  for (let i = 0; i < 12; i++) {
    const line = document.createElementNS(svgNS, "line");
    const angle = (i * 2 * Math.PI) / 12;

    line.setAttribute("x1", cx);
    line.setAttribute("y1", cy);
    line.setAttribute("x2", cx + 15 * Math.cos(angle));
    line.setAttribute("y2", cy + 15 * Math.sin(angle));
    line.setAttribute("stroke", "rgba(255,255,255,0.6)");
    line.setAttribute("stroke-width", "1");

    svg.appendChild(line);
  }

  // partículas brillantes
  for (let i = 0; i < 5; i++) {
    const sparkle = document.createElementNS(svgNS, "circle");

    sparkle.setAttribute("cx", cx + (Math.random()-0.5) * 30);
    sparkle.setAttribute("cy", cy + (Math.random()-0.5) * 30);
    sparkle.setAttribute("r", Math.random() * 2 + 1);
    sparkle.setAttribute("fill", "white");
    sparkle.setAttribute("opacity", "0.8");

    svg.appendChild(sparkle);
  }

  document.body.appendChild(svg);
}

document.addEventListener("click", (e) => {
  createFlower(e.clientX, e.clientY);
});


