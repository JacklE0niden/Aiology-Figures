// D3.js implementation of Transformer Model Diagrams
// Replicates the Replacement Model and Attribution Graph from the image

// Set up the SVG container (absolute canvas)
const WIDTH = 1600;
const HEIGHT = 550;
// Create SVG and a relative container spanning the drawable area
const svg = d3
  .select("#visualization")
  .append("svg")
  .attr("width", WIDTH)
  .attr("height", HEIGHT);

const wholeScreen = svg.append("g").attr("transform", `translate(0,0)`);

function drawFeatureCard(
  plotArea,
  x,
  y,
  width,
  height,
  imgPath,
  description,
  rightLabel
) {
  const PADDING = 12;
  const RADIUS = 10;

  const group = plotArea
    .append("g")
    .attr("class", "feature-card")
    .attr("id", `feature-card-${description}`)
    .attr("transform", `translate(${x}, ${y})`);

  // Card background
  group
    .append("rect")
    .attr("width", width)
    .attr("height", height)
    .attr("rx", RADIUS)
    .attr("ry", RADIUS)
    .attr("fill", globalColors.white)
    .attr("stroke", globalColors.grey)
    .attr("stroke-width", 1);

  // Top banner area with blue fill
  const headerHeight = 28;
  const headerPath = [
    `M 0 ${RADIUS}`,
    `Q 0 0 ${RADIUS} 0`,
    `L ${width - RADIUS} 0`,
    `Q ${width} 0 ${width} ${RADIUS}`,
    `L ${width} ${headerHeight}`,
    `L 0 ${headerHeight}`,
    "Z",
  ].join(" ");
  group.append("path").attr("d", headerPath).attr("fill", globalColors.blue);

  group
    .append("text")
    .attr("x", PADDING)
    .attr("y", PADDING + 4.08)
    .attr("fill", globalColors.white)
    .attr("dominant-baseline", "middle")
    .attr("font-size", `${0.6 * headerHeight}px`)
    .attr("font-weight", "bold")
    .attr("text-anchor", "start")
    .text(description || "");

  // Optional right-aligned top label anchored to the rightmost edge
  if (rightLabel) {
    group
      .append("text")
      .attr("x", width - PADDING + 3)
      .attr("y", PADDING + 4.08)
      .attr("fill", globalColors.white)
      .attr("dominant-baseline", "middle")
      .attr("font-size", `${0.6 * headerHeight}px`)
      //   .attr("font-weight", "bold")s
      .attr("text-anchor", "end")
      .text(rightLabel || "");
  }

  // Image occupies area below header
  const imageHeight = Math.max(0, height - headerHeight);
  if (imgPath && imageHeight > 0) {
    const clipId = `clip-${Math.random().toString(36).slice(2)}`;
    const rootSel = plotArea.node().ownerSVGElement
      ? d3.select(plotArea.node().ownerSVGElement)
      : plotArea;
    const defsSel = rootSel.select("defs").empty()
      ? rootSel.append("defs")
      : rootSel.select("defs");
    // Clip shape: flat top at headerHeight, rounded bottom corners matching card radius
    defsSel
      .append("clipPath")
      .attr("id", clipId)
      .append("path")
      .attr(
        "d",
        [
          `M 0 ${headerHeight}`,
          `L ${width} ${headerHeight}`,
          `L ${width} ${height - RADIUS}`,
          `Q ${width} ${height} ${width - RADIUS} ${height}`,
          `L ${RADIUS} ${height}`,
          `Q 0 ${height} 0 ${height - RADIUS}`,
          "Z",
        ].join(" ")
      );

    group
      .append("image")
      .attr("href", imgPath)
      .attr("x", 0)
      .attr("y", headerHeight)
      .attr("width", width)
      .attr("height", imageHeight)
      .attr("preserveAspectRatio", "xMidYMid slice")
      .attr("clip-path", `url(#${clipId})`);
  }

  return group;
}

// Initialize the visualization
function init() {
  drawFeatureCard(
    wholeScreen,
    0,
    0,
    250,
    91.2,
    "imgs/feature-18341-activations.svg",
    "Plural",
    "18341"
  );

  drawFeatureCard(
    wholeScreen,
    280,
    0,
    250,
    91.2,
    "imgs/feature-47045-activations.svg",``
    "Plural Subjects",
    "47045"
  );

  drawFeatureCard(
    wholeScreen,
    560,
    0,
    400,
    91.2,
    "imgs/feature-68813-activations.svg",
    "Compounds/Postposition Attributives",
    "68813"
  );

  drawFeatureCard(
    wholeScreen,
    990,
    0,
    400,
    91.2,
    "imgs/feature-69636-activations.svg",
    "Endings of Postposition Attributives",
    "69636"
  );
}

// Run when the page loads
if (typeof d3 !== "undefined") {
  init();
  addExportButton();
} else {
  // Load D3.js if not already available
  const script = document.createElement("script");
  script.src = "https://d3js.org/d3.v7.min.js";
  script.onload = () => {
    init();
    addExportButton();
  };
  document.head.appendChild(script);
}
