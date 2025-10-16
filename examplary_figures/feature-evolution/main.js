// D3.js implementation of Transformer Model Diagrams
// Replicates the Replacement Model and Attribution Graph from the image

// Set up the SVG container (absolute canvas)
const WIDTH = 1200;
const HEIGHT = 550;
// Create SVG and a relative container spanning the drawable area
const svg = d3
  .select("#visualization")
  .append("svg")
  .attr("width", WIDTH)
  .attr("height", HEIGHT);

const wholeScreen = svg.append("g").attr("transform", `translate(0,0)`);
// Sample language model loss data
const lossData = {
  training: [
    { ckpt: 0, loss: 4.2 },
    { ckpt: 1, loss: 3.8 },
    { ckpt: 2, loss: 3.5 },
    { ckpt: 3, loss: 3.2 },
    { ckpt: 4, loss: 2.9 },
    { ckpt: 5, loss: 2.7 },
    { ckpt: 6, loss: 2.5 },
    { ckpt: 7, loss: 2.3 },
    { ckpt: 8, loss: 2.1 },
    { ckpt: 9, loss: 1.9 },
    { ckpt: 10, loss: 1.8 },
    { ckpt: 11, loss: 1.7 },
    { ckpt: 12, loss: 1.6 },
    { ckpt: 13, loss: 1.5 },
    { ckpt: 14, loss: 1.4 },
    { ckpt: 15, loss: 1.3 },
    { ckpt: 16, loss: 1.2 },
    { ckpt: 17, loss: 1.1 },
    { ckpt: 18, loss: 1.0 },
    { ckpt: 19, loss: 0.95 },
    { ckpt: 20, loss: 0.9 },
    { ckpt: 21, loss: 0.85 },
    { ckpt: 22, loss: 0.8 },
    { ckpt: 23, loss: 0.75 },
    { ckpt: 24, loss: 0.7 },
    { ckpt: 25, loss: 0.65 },
    { ckpt: 26, loss: 0.6 },
    { ckpt: 27, loss: 0.55 },
    { ckpt: 28, loss: 0.5 },
    { ckpt: 29, loss: 0.45 },
    { ckpt: 30, loss: 0.4 },
    { ckpt: 31, loss: 0.35 },
  ],
};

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
      .attr("font-weight", "bold")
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
  const { x, y } = coordinates(WIDTH, HEIGHT);

  // Set up margins and plot area
  const plotWidth = x(0.6);
  const plotHeight = y(0.86);
  const plotX = x(0.35);
  const plotY = y(0.03);

  // Create plot area
  const plotArea = wholeScreen
    .append("g")
    .attr("transform", `translate(${plotX}, ${plotY})`);

  // Set up scales
  const xScale = d3.scaleLinear().domain([-1, 32]).range([0, plotWidth]);

  const yScale = d3.scaleLinear().domain([0, 4.7]).range([plotHeight, 0]);

  // Create line generators
  const lossLine = d3
    .line()
    .x((d) => xScale(d.ckpt))
    .y((d) => yScale(d.loss))
    .curve(d3.curveMonotoneX);

  // Add axes
  const xAxis = d3
    .axisBottom(xScale)
    .tickFormat((d) => `${d}`)
    .ticks(6);

  const yAxis = d3.axisRight(yScale).tickFormat("");

  plotArea
    .append("g")
    .attr("class", "x-axis")
    .attr("transform", `translate(0, ${plotHeight})`)
    .call(xAxis)
    .selectAll("text")
    .attr("font-size", "12px")
    .attr("fill", darkGrey);

  // Style the x-axis domain line (bottom border)
  plotArea
    .select(".x-axis .domain")
    .attr("stroke", globalColors.darkGrey)
    .attr("stroke-width", 1);

  plotArea
    .append("g")
    .attr("class", "y-axis")
    .attr("transform", `translate(${plotWidth}, 0)`)
    .call(yAxis)
    .selectAll("text")
    .attr("font-size", "12px")
    .attr("fill", darkGrey);

  // Style the y-axis domain line (right border)
  plotArea
    .select(".y-axis .domain")
    .attr("stroke", globalColors.darkGrey)
    .attr("stroke-width", 1);

  // Style tick marks
  plotArea
    .selectAll(".tick line")
    .attr("stroke", globalColors.darkGrey)
    .attr("stroke-width", 1);

  // Add axis labels
  plotArea
    .append("text")
    .attr("x", plotWidth / 2)
    .attr("y", plotHeight + 50)
    .attr("text-anchor", "middle")
    .attr("font-size", "16px")
    .attr("fill", globalColors.deepDarkGrey)
    .text("Training Snapshots");

  plotArea
    .append("text")
    .attr("x", plotWidth + 50)
    .attr("y", plotHeight / 2)
    .attr("text-anchor", "middle")
    .attr("font-size", "16px")
    .attr("fill", globalColors.deepDarkGrey)
    .attr(
      "transform",
      "rotate(90, " + (plotWidth + 25) + ", " + plotHeight / 2 + ")"
    )
    .text("Training Loss");

  // Draw training loss curve
  plotArea
    .append("path")
    .datum(lossData.training)
    .attr("fill", "none")
    .attr("stroke", globalColors.blue)
    .attr("stroke-width", 3)
    .attr("d", lossLine);

  // Add data points for training loss
  plotArea
    .selectAll(".training-points")
    .data(lossData.training)
    .enter()
    .append("circle")
    .attr("class", "training-points")
    .attr("id", (d) => `training-point-${d.ckpt}`)
    .attr("cx", (d) => xScale(d.ckpt))
    .attr("cy", (d) => yScale(d.loss))
    .attr("r", 4)
    .attr("fill", globalColors.blue)
    .attr("stroke", globalColors.blue)
    .attr("stroke-width", 2);

  // Feature cards
  const cardWidth = 300;
  const wideCardWidth = 400;
  const cardHeight = 91.2;
  const initializationFeatureCard = drawFeatureCard(
    plotArea,
    x(0.1),
    y(0.04),
    cardWidth,
    cardHeight,
    "imgs/feature-1154-activations.svg",
    "Single-token Feature"
    // 'DATASET EXAMPLE'
  );

  const previousTokenFeatureCard = drawFeatureCard(
    plotArea,
    x(0.24),
    y(0.24),
    cardWidth,
    cardHeight,
    "imgs/feature-1635-activations.svg",
    "Previous Token Feature"
  );

  const magazineFeatureCard = drawFeatureCard(
    plotArea,
    x(0.32),
    y(0.44),
    cardWidth,
    cardHeight,
    "imgs/feature-11370-activations.svg",
    "Concept of Magazine"
  );

  const contextFeatureCard = drawFeatureCard(
    wholeScreen,
    x(0.355),
    y(0.7),
    wideCardWidth,
    cardHeight,
    "imgs/feature-30780-activations.svg",
    "",
    "Awareness of Temporal Relationships"
  );

  // Connect snapshots to cards
  function connectSnapshotToCard(snapshotIdx, card, cornerFunc = getLeft) {
    line(
      plotArea,
      {
        x: xScale(snapshotIdx),
        y: yScale(lossData.training[snapshotIdx].loss),
      },
      add(cornerFunc(card), { x: -plotX, y: -plotY }),
      {
        stroke: globalColors.blue,
        strokeWidth: 1.4,
        dasharray: "6,4",
        // opacity: 0.6,
      }
    );
  }

  connectSnapshotToCard(0, initializationFeatureCard, getLeft);
  connectSnapshotToCard(10, previousTokenFeatureCard, getBottomLeft);
  connectSnapshotToCard(12, magazineFeatureCard, getLeft);
  connectSnapshotToCard(21, contextFeatureCard, getRight);

  // Annotation area
  const annotationArea = wholeScreen
    .append("g")
    .attr("transform", "translate(0, 0)");

  function drawAnnotation(
    x,
    y,
    width,
    height,
    title,
    description,
    connectedSnapshotIdx
  ) {
    annotationArea
      .append("text")
      .attr("x", x + 5)
      .attr("y", y + 5)
      .attr("text-anchor", "start")
      .attr("font-size", "18px")
      .attr("font-weight", "bold")
      .attr("dominant-baseline", "hanging")
      .attr("fill", globalColors.deepDarkGrey)
      .text(title);

    var wrap = d3.textwrap().bounds({ width: width, height: height });
    const descriptionText = annotationArea
      .append("text")
      .attr("x", x + 5)
      .attr("y", y + 35)
      .attr("text-anchor", "start")
      .attr("font-size", "16px")
      .attr("fill", globalColors.deepDarkGrey)
      .attr("dominant-baseline", "hanging")
      .text(description)
      .call(wrap);

    const bbox = descriptionText.node().getBBox();
    annotationArea
      .append("rect")
      .attr("x", x + width + 5)
      .attr("y", bbox.y - 25)
      .attr("width", 3)
      .attr("height", bbox.height + 25)
      .attr("fill", globalColors.grey);

    connectedSnapshotIdx.forEach((idx) => {
      line(
        wholeScreen,
        { x: x + width + 5, y: bbox.y + 5 },
        {
          x: xScale(idx) + plotX,
          y: yScale(lossData.training[idx].loss) + plotY,
        },
        {
          stroke: globalColors.grey,
          strokeWidth: 1.4,
          dasharray: "6,4",
          // opacity: 0.8,
        }
      ).lower();
    });
  }
  const xPadding = x(0.07);
  const width = x(0.25);

  drawAnnotation(
    xPadding,
    y(0.02),
    width,
    y(0.15),
    (title = "Initialization Features"),
    (description =
      "Features activating on specific tokens exist at initialization."),
    (connectedSnapshotIdx = [0])
  );
  drawAnnotation(
    xPadding,
    y(0.25),
    width,
    y(0.15),
    (title = "Learning Zipf's Law"),
    (description =
      "During early training, the model learns statistical regularities."),
    (connectedSnapshotIdx = [1, 3, 5, 7])
  );
  drawAnnotation(
    xPadding,
    y(0.48),
    width,
    y(0.15),
    (title = "Feature Emergence"),
    (description = "Most features begin to emerge at this point."),
    (connectedSnapshotIdx = [10, 12])
  );
  drawAnnotation(
    xPadding,
    y(0.71),
    width,
    y(0.15),
    (title = "Complex Features"),
    (description =
      "Complex features (e.g., sentence structures) form in later training stages."),
    (connectedSnapshotIdx = [21])
  );
  // drawAnnotation(x(0.02), y(0.6), x(0.2), y(0.15), 'Context', 'The context of the example.');

  // var wrap = d3.textwrap().bounds({ width: width, height: y(0.15) });
  // annotationArea
  //   .append("text")
  //   .attr("x", x(0.025))
  //   .attr("y", y(0))
  //   .attr("text-anchor", "start")
  //   .attr("dominant-baseline", "hanging")
  //   .attr("font-size", "14px")
  //   .attr("font-weight", "bold")
  //   .text("Overview of Feature Evolution in Language Model Pretraining");

  phaseChangeX = xScale(10) + plotX;
  wholeScreen
    .append("rect")
    .attr("x", phaseChangeX)
    .attr("y", 0)
    .attr("width", x(0.95) - phaseChangeX)
    .attr("height", plotHeight + plotY)
    .attr("fill", globalColors.lightBlue)
    .attr("opacity", 0.15)
    .lower();

  wholeScreen
    .append("rect")
    .attr("x", plotX)
    .attr("y", 0)
    .attr("width", xScale(10))
    .attr("height", plotHeight + plotY)
    .attr("fill", globalColors.lightOrange)
    .attr("opacity", 0.15)
    .lower();

  wholeScreen
    .append("text")
    .attr("x", phaseChangeX + 8)
    .attr("y", 8)
    .attr("font-size", "18px")
    .attr("text-anchor", "start")
    .attr("dominant-baseline", "hanging")
    .attr("font-weight", "bold")
    .attr("fill", globalColors.darkGrey)
    .text("Feature Learning Phase")
    .lower();

  wholeScreen
    .append("text")
    .attr("x", phaseChangeX - 8)
    .attr("y", 8)
    .attr("font-size", "18px")
    .attr("text-anchor", "end")
    .attr("dominant-baseline", "hanging")
    .attr("font-weight", "bold")
    .attr("fill", globalColors.darkGrey)
    .text("Statistical Learning Phase")
    .lower();
}
// Function to export SVG to file
function exportSVG() {
  const svgElement = document.querySelector("#visualization svg");
  if (!svgElement) {
    console.error("SVG element not found");
    return;
  }

  // Clone the SVG to avoid modifying the original
  const svgClone = svgElement.cloneNode(true);

  // Add XML namespace if not present
  svgClone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  svgClone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");

  // Get the SVG as string
  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svgClone);

  // Create blob and download
  const blob = new Blob([svgString], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "feature-evolution.svg";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Clean up
  URL.revokeObjectURL(url);

  console.log("SVG exported successfully!");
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
