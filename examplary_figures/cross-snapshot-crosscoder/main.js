// D3.js implementation of Transformer Model Diagrams
// Replicates the Replacement Model and Attribution Graph from the image

// Set up the SVG container (absolute canvas)
const WIDTH = 1200;
const HEIGHT = 480;

// Create SVG and a relative container spanning the drawable area
const svg = d3
  .select("#visualization")
  .append("svg")
  .attr("width", WIDTH)
  .attr("height", HEIGHT);

const layer1 = svg.append("g").attr("transform", "translate(0,0)");
const layer2 = svg.append("g").attr("transform", "translate(0,0)");

function createTransformers() {
  const { x, y } = coordinates(0.4 * WIDTH, HEIGHT);

  layer1
    .append("text")
    .attr("x", x(0.05))
    .attr("y", y(0.03))
    .attr("text-anchor", "start")
    .attr("font-size", "20px")
    .attr("dominant-baseline", "middle")
    .attr("fill", globalColors.textTitle)
    .attr("font-weight", "bold")
    .text("Collecting Activations");

  var wrap = d3.textwrap().bounds({ height: y(0.1), width: x(0.9) });
  layer1
    .append("text")
    .attr("x", x(0.05))
    .attr("y", y(0.09))
    .attr("text-anchor", "start")
    .attr("font-size", "18px")
    .attr("dominant-baseline", "middle")
    .attr("fill", globalColors.textGrey)
    .text(
      "The Crosscoder is trained to simultaneously decompose the activations - at a given position and a given input - of multiple pre-training snapshots."
    )
    .call(wrap);

  line(
    layer1,
    { x: x(0.05), y: y(0.23) },
    { x: x(0.95), y: y(0.23) },
    {
      stroke: globalColors.darkGrey,
      strokeWidth: 2,
      arrowEnd: true,
      arrowSize: 10,
      class: "cross-snapshot-crosscoder",
    }
  );
  layer1
    .append("text")
    .attr("x", x(0.93))
    .attr("y", y(0.25))
    .attr("text-anchor", "end")
    .attr("font-size", "18px")
    .attr("dominant-baseline", "hanging")
    .attr("fill", globalColors.darkGrey)
    .attr("font-weight", "20px")
    .text("Training Progress");

  // Input box
  const inputBox = layer1
    .append("rect")
    .attr("x", x(0.1))
    .attr("y", y(0.86))
    .attr("width", x(0.8))
    .attr("height", y(0.08))
    .attr("fill", "none")
    .attr("stroke", globalColors.darkGrey)
    .attr("stroke-width", 2)
    .attr("rx", 5);

  const inputText = layer1
    .append("text")
    .attr("x", x(0.5))
    .attr("y", y(0.9))
    .attr("text-anchor", "middle")
    .attr("font-size", "20px")
    .attr("dominant-baseline", "middle")
    .attr("fill", globalColors.darkGrey)
    .attr("font-weight", "bold");

  inputText.append("tspan").text("Input: The fox ");
  inputText
    .append("tspan")
    .text("jumps")
    .attr("fill", globalColors.deepBlue)
    .style("text-decoration", "underline")
    .style("text-decoration-color", globalColors.blue);
  inputText.append("tspan").text(" over the lazy dog");

  const blockWidth = x(0.3);
  const blockStart = x(0.05);
  const blockHeight = y(0.42);
  const blockEnd = x(1) - blockStart;
  const numBlocks = 6;
  const blockGap = (blockEnd - blockStart - blockWidth) / (numBlocks - 1);
  const blockX = Array.from(
    { length: numBlocks },
    (_, i) => blockStart + blockGap * (numBlocks - i - 1)
  );
  const blockY = y(0.32);
  const colorScale = getColorScale(
    (startHex = globalColors.lightBlue),
    (endHex = globalColors.lightGrey),
    (numTicks = numBlocks)
  );
  const colorScale1 = getColorScale(
    (startHex = globalColors.lightOrange),
    (endHex = globalColors.lightGrey),
    (numTicks = numBlocks)
  );
  for (let i = 0; i < numBlocks; i++) {
    let by = blockY + i * 5;
    // Transformer block
    layer1
      .append("rect")
      .attr("class", `snapshot-${i}`)
      .attr("x", blockX[i])
      .attr("y", by)
      .attr("width", blockWidth)
      .attr("height", blockHeight)
      .attr("fill", colorScale[i])
      .attr("stroke", globalColors.darkGrey)
      .attr("stroke-width", 1.2)
      .attr("rx", 5);

    // snapshot-${idx} annnotation
    layer1
      .append("text")
      .attr("x", blockX[i] + blockWidth - 18)
      .attr("y", by + blockHeight - 9)
      .attr("text-anchor", "end")
      .attr("font-size", "18px")
      .attr("font-weight", "bold")
      .attr("dominant-baseline", "auto")
      .attr("fill", globalColors.darkGrey)
      .attr("opacity", 0.8)
      .text(`Snapshot ${numBlocks - i - 1}`);

    const middleLine = blockX[i] + blockWidth / 2;
    var transformerBlockWidth = 0.8 * blockWidth;
    var transformerBlockHeight = 0.2 * blockHeight;
    var transformerBlockY = by + blockHeight * 0.7;

    const transformerBlock = layer1
      .append("rect")
      .attr("x", middleLine - transformerBlockWidth / 2)
      .attr("y", transformerBlockY - transformerBlockHeight / 2)
      .attr("width", transformerBlockWidth)
      .attr("height", transformerBlockHeight)
      .attr("fill", "none")
      .attr("stroke", globalColors.darkGrey)
      .attr("stroke-width", 1.2)
      .attr("rx", 5);

    const blockCenter = getCenter(transformerBlock);
    layer1
      .append("text")
      .attr("x", blockCenter.x)
      .attr("y", blockCenter.y)
      .attr("text-anchor", "middle")
      .attr("font-size", "14px")
      .attr("font-weight", "bold")
      .attr("dominant-baseline", "middle")
      .attr("fill", globalColors.darkGrey)
      .attr("opacity", 0.8)
      .text(`Layer i`);

    const neuronBlockWidth = 0.6 * blockWidth;
    const neuronBlockHeight = 0.15 * blockHeight;
    const neuronBlockY = by + blockHeight * 0.45;

    const neuronBlock = layer1
      .append("rect")
      .attr("class", `neuron-block-${i}`)
      .attr("x", blockCenter.x - neuronBlockWidth / 2)
      .attr("y", neuronBlockY - neuronBlockHeight / 2)
      .attr("width", neuronBlockWidth)
      .attr("height", neuronBlockHeight)
      .attr("fill", colorScale1[i])
      .attr("stroke", globalColors.darkGrey)
      .attr("stroke-width", 2)
      .attr("rx", 5);

    const neuronSize = x(0.03);
    const neuronBlockCenter = getCenter(neuronBlock);

    for (let j = 0; j < 4; j++) {
      const neuronCenter = add(neuronBlockCenter, {
        x: (j - 1.5) * 0.23 * neuronBlockWidth,
      });
      layer1
        .append("rect")
        .attr("x", neuronCenter.x - neuronSize / 2)
        .attr("y", neuronBlockY - neuronSize / 2)
        .attr("width", neuronSize)
        .attr("height", neuronSize)
        .attr("fill", colorScale1[i])
        .attr("stroke", globalColors.darkGrey)
        .attr("stroke-width", 2)
        .attr("rx", 3);
    }

    transformerBlockWidth = 0.8 * blockWidth;
    transformerBlockHeight = 0.2 * blockHeight;
    transformerBlockY = by + blockHeight * 0.2;

    const transformerBlock1 = layer1
      .append("rect")
      .attr("x", middleLine - transformerBlockWidth / 2)
      .attr("y", transformerBlockY - transformerBlockHeight / 2)
      .attr("width", transformerBlockWidth)
      .attr("height", transformerBlockHeight)
      .attr("fill", "none")
      .attr("stroke", globalColors.darkGrey)
      .attr("stroke-width", 1.4)
      .attr("rx", 5);

    const blockCenter1 = getCenter(transformerBlock1);
    layer1
      .append("text")
      .attr("x", blockCenter1.x)
      .attr("y", blockCenter1.y)
      .attr("text-anchor", "middle")
      .attr("font-size", "14px")
      .attr("font-weight", "bold")
      .attr("dominant-baseline", "middle")
      .attr("fill", globalColors.darkGrey)
      .attr("opacity", 0.8)
      .text(`Layer i+1`);

    let dest = getBottom(layer1.select(`.snapshot-${i}`).nodes()[0]);
    if (i < numBlocks - 1) {
      dest = add(dest, { x: blockWidth / 4 });
    }
    const src = getTop(inputBox);
    line(layer1, src, dest, {
      stroke: globalColors.darkGrey,
      strokeWidth: 2,
      class: "snapshot-connection",
      middlePoints: [
        { x: src.x, y: src.y - 13 },
        { x: dest.x, y: src.y - 13 },
      ],
      curveBeta: 10,
      arrowEnd: true,
      arrowSize: 10,
    });

    line(
      layer1,
      getBottom(transformerBlock),
      add(getBottom(transformerBlock), { y: y(0.04) }),
      {
        stroke: globalColors.darkGrey,
        strokeWidth: 1.5,
        dasharray: "6,4",
      }
    );

    line(
      layer1,
      getTop(transformerBlock1),
      add(getTop(transformerBlock1), { y: -y(0.03) }),
      {
        stroke: globalColors.darkGrey,
        strokeWidth: 1.5,
        dasharray: "6,4",
      }
    );

    line(layer1, getTop(transformerBlock), getBottom(neuronBlock), {
      stroke: globalColors.darkGrey,
      strokeWidth: 1.5,
    });

    line(layer1, getTop(neuronBlock), getBottom(transformerBlock1), {
      stroke: globalColors.darkGrey,
      strokeWidth: 1.5,
    });
  }
}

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
  const headerHeight = 0.29 * height;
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
    .attr("y", PADDING + 2)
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
      .attr("y", PADDING + 2)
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

function drawBarPlot(
  plotArea,
  x,
  y,
  width,
  height,
  data,
  title,
  color = globalColors.blue
) {
  const group = plotArea
    .append("g")
    .attr("class", "bar-plot")
    .attr("transform", `translate(${x}, ${y})`);

  // Title
  group
    .append("text")
    .attr("x", width / 2)
    .attr("y", 12)
    .attr("text-anchor", "middle")
    .attr("font-size", "15px")
    .attr("font-weight", "bold")
    .attr("fill", globalColors.darkGrey)
    .text(title);

  const plotAreaHeight = height - 26;
  const plotAreaY = 26;
  const barWidth = width / data.length;
  const maxValue = Math.max(...data);

  // Draw bars
  data.forEach((value, i) => {
    const barHeight = (value / maxValue) * plotAreaHeight;
    const barX = i * barWidth;
    const barY = plotAreaY + plotAreaHeight - barHeight;

    group
      .append("rect")
      .attr("x", barX)
      .attr("y", barY)
      .attr("width", barWidth)
      .attr("height", barHeight)
      .attr("fill", color)
      .attr("opacity", 0.8);
  });

  return group;
}

function createCrosscoder() {
  const { x, y } = coordinates(WIDTH, HEIGHT, (startX = 0.4 * WIDTH));
  function X(distance) {
    return x(distance) - x(0);
  }
  const cardWidth = X(0.24);
  const cardHeight = y(0.17);

  const cardPositions = [
    { x: x(0.04), y: y(0.6) },
    { x: x(0.34), y: y(0.6) },
  ];

  featureCard1 = drawFeatureCard(
    layer1,
    cardPositions[0].x,
    cardPositions[0].y,
    cardWidth,
    cardHeight,
    "imgs/jump-sfns.svg",
    '"Jump" Feature'
  );

  featureCard2 = drawFeatureCard(
    layer1,
    cardPositions[1].x,
    cardPositions[1].y,
    cardWidth,
    cardHeight,
    "imgs/singular-verb-sfns.svg",
    "Singular Verb"
  );

  const featureBoxWidth = X(0.5);
  const featureBoxHeight = y(0.1);
  const featureBoxX = x(0.06);
  const featureBoxY = y(0.46);
  const featureBox = layer1
    .append("rect")
    .attr("x", featureBoxX)
    .attr("y", featureBoxY)
    .attr("width", featureBoxWidth)
    .attr("height", featureBoxHeight)
    .attr("fill", globalColors.lightBlue)
    .attr("stroke", globalColors.deepBlue)
    .attr("stroke-width", 2)
    .attr("rx", 5);

  // Feature circles
  const numCircles = 7;
  const activatedFeatures = [2, 5];
  for (let i = 0; i < numCircles; i++) {
    layer2
      .append("circle")
      .attr("cx", featureBoxX + ((i + 1) / (numCircles + 1)) * featureBoxWidth)
      .attr("cy", featureBoxY + featureBoxHeight / 2)
      .attr("r", 0.3 * featureBoxHeight)
      .attr(
        "fill",
        activatedFeatures.includes(i)
          ? globalColors.blue
          : globalColors.lightGrey
      )
      .attr(
        "stroke",
        activatedFeatures.includes(i)
          ? globalColors.deepBlue
          : globalColors.darkGrey
      )
      .attr("stroke-width", 2)
      .attr("class", `feature-circle-${i}`);
  }

  activatedFeatures.forEach((circleIndex, idx) => {
    const circleX =
      featureBoxX + ((circleIndex + 1) / (numCircles + 1)) * featureBoxWidth;
    const circleY = featureBoxY + featureBoxHeight / 2;

    // Calculate connection point on card (top center)
    const cardX = cardPositions[idx].x + cardWidth / 2;
    const cardY = cardPositions[idx].y;

    // Draw connection line with intermediate point to avoid other elements
    const path = line(
      layer1,
      { x: circleX, y: circleY },
      { x: cardX, y: cardY },
      {
        stroke: globalColors.darkGrey,
        strokeWidth: 2,
        dasharray: "6,4",
        opacity: 0.7,
        class: `feature-connection-${circleIndex}`,
      }
    );
  });

  for (let i = 0; i < 6; i++) {
    const neuronBox = layer1.select(`.neuron-block-${i}`).nodes()[0];
    curvedLine(layer1, getBottomRight(neuronBox), getBottomLeft(featureBox), {
      stroke: globalColors.orange,
      strokeWidth: 2,
      curveSide: "right",
      curveDistance: 40,
      arrowEnd: true,
      arrowSize: 10,
      opacity: 1 - 0.1 * i,
    });

    curvedLine(layer1, getTopLeft(featureBox), getTopRight(neuronBox), {
      stroke: globalColors.deepBlue,
      strokeWidth: 2,
      curveSide: "right",
      curveDistance: 40,
      arrowEnd: true,
      arrowSize: 10,
      opacity: 1 - 0.1 * i,
    });
  }

  // layer1
  //   .append("text")
  //   .attr("x", x(0.64))
  //   .attr("y", y(0.44) + featureBoxHeight + y(0.02))
  //   .attr("text-anchor", "start")
  //   .attr("font-size", "18px")
  //   .attr("dominant-baseline", "middle")
  //   .attr("fill", globalColors.darkGrey)
  //   .text("Feature");

  // Bar plots for decoder norms
  const barPlotWidth = cardWidth;
  const barPlotHeight = y(0.22);
  const barPlotY = y(0.2);
  // Sample data for decoder norms (32 features)
  const jumpDecoderNorms = [
    0.665037989616394, 0.6650171875953674, 0.6644179821014404,
    0.6413107514381409, 0.5214952230453491, 0.3520909249782562,
    0.44962722063064575, 0.523472249507904, 0.41439732909202576,
    0.3357076048851013, 0.3698536157608032, 0.41668403148651123,
    0.4112572968006134, 0.3963163495063782, 0.39456233382225037,
    0.38102906942367554, 0.36959555745124817, 0.346207857131958,
    0.3371294140815735, 0.33691999316215515, 0.3133523464202881,
    0.2903047800064087, 0.27931708097457886, 0.26649218797683716,
    0.2528325319290161, 0.24281810224056244, 0.23307645320892334,
    0.22259970009326935, 0.2163386046886444, 0.21030667424201965,
    0.20976245403289795, 0.2091454714536667,
  ];
  const verbDecoderNorms = [
    0.061002038419246674, 0.06099666655063629, 0.06096881255507469,
    0.06060314550995827, 0.05899805948138237, 0.05685693770647049,
    0.05851197987794876, 0.06047116965055466, 0.06294085085391998,
    0.19309577345848083, 0.5010102391242981, 0.6544694900512695,
    0.616233766078949, 0.5717242360115051, 0.5336821675300598,
    0.5116018056869507, 0.4808093011379242, 0.4526805877685547,
    0.4406057894229889, 0.41527459025382996, 0.37712225317955017,
    0.35173743963241577, 0.3332768380641937, 0.3072432279586792,
    0.2833787500858307, 0.2718537151813507, 0.2637024521827698,
    0.24700422585010529, 0.2398947775363922, 0.23560287058353424,
    0.23291127383708954, 0.23125435411930084,
  ];

  // Bar plot for "Jump" feature
  drawBarPlot(
    layer1,
    cardPositions[0].x,
    barPlotY,
    barPlotWidth,
    barPlotHeight,
    jumpDecoderNorms,
    "Form at initialization",
    globalColors.blue
  );

  // Bar plot for "Singular Verb" feature
  drawBarPlot(
    layer1,
    cardPositions[1].x,
    barPlotY,
    barPlotWidth,
    barPlotHeight,
    verbDecoderNorms,
    "Emerge at mid-training",
    globalColors.orange
  );

  // Connect feature circles to bar plots
  activatedFeatures.forEach((circleIndex, idx) => {
    const circleX =
      featureBoxX + ((circleIndex + 1) / (numCircles + 1)) * featureBoxWidth;
    const circleY = featureBoxY + featureBoxHeight / 2;

    // Calculate connection point on bar plot (bottom center)
    const barPlotX = cardPositions[idx].x + barPlotWidth / 2;
    const barPlotBottomY = barPlotY + barPlotHeight;

    // Draw connection line
    line(
      layer1,
      { x: circleX, y: circleY },
      { x: barPlotX, y: barPlotBottomY },
      {
        stroke: idx === 0 ? globalColors.blue : globalColors.orange,
        strokeWidth: 2,
        dasharray: "4,3",
        opacity: 0.8,
        class: `feature-to-barplot-connection-${circleIndex}`,
      }
    );
  });

  layer1
    .append("text")
    .attr("x", x(0.04))
    .attr("y", y(0.03))
    .attr("text-anchor", "start")
    .attr("font-size", "20px")
    .attr("font-weight", "bold")
    .attr("dominant-baseline", "middle")
    .attr("fill", globalColors.textTitle)
    .text("Decoder Norms");

  const wrap1 = d3.textwrap().bounds({ height: y(1), width: X(0.54) });
  layer1
    .append("text")
    .attr("x", x(0.04))
    .attr("y", y(0.09))
    .attr("text-anchor", "start")
    .attr("font-size", "18px")
    .attr("dominant-baseline", "middle")
    .attr("fill", globalColors.textGrey)
    .text(
      "Crosscoder decoder norms reflect the evolution of features throughout pre-training."
    )
    .call(wrap1);

  layer1
    .append("text")
    .attr("x", x(0.04))
    .attr("y", y(0.87))
    .attr("text-anchor", "start")
    .attr("font-size", "20px")
    .attr("font-weight", "bold")
    .attr("dominant-baseline", "middle")
    .attr("fill", globalColors.textTitle)
    .text("Interpretation");

  const wrap2 = d3.textwrap().bounds({ height: y(1), width: X(0.54) });
  layer1
    .append("text")
    .attr("x", x(0.04))
    .attr("y", y(0.93))
    .attr("text-anchor", "start")
    .attr("font-size", "18px")
    .attr("dominant-baseline", "middle")
    .attr("fill", globalColors.textGrey)
    .text("Features are interpreted by their top activations.")
    .call(wrap2);
}

function init() {
  createTransformers();
  createCrosscoder();
}

// Run when the page loads
if (typeof d3 !== "undefined") {
  init();
} else {
  // Load D3.js if not already available
  const script = document.createElement("script");
  script.src = "https://d3js.org/d3.v7.min.js";
  script.onload = init;
  document.head.pushChild(script);
}
