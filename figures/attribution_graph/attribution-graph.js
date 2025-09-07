// D3.js implementation of Transformer Model Diagrams
// Replicates the Replacement Model and Attribution Graph from the image

// Set up the SVG container (absolute canvas)
const width = 1200;
const height = 600;
const margin = { top: 40, right: 40, bottom: 40, left: 40 };

// Create SVG and a relative container spanning the drawable area
const svg = d3.select('#visualization')
  .append('svg')
  .attr('width', width)
  .attr('height', height);

// Root relative container for all content, inset by margins
const rootRel = RelSVG.container(svg, {
  x: margin.left,
  y: margin.top,
  width: width - margin.left - margin.right,
  height: height - margin.top - margin.bottom
});

// Two side-by-side regions: left (Replacement Model) and right (Attribution Graph)
const leftRel = RelSVG.container(rootRel.group, {
  x: 0,
  y: 0,
  width: rootRel.width * 0.5,
  height: rootRel.height
});

const rightRel = RelSVG.container(rootRel.group, {
  x: rootRel.width * 0.5,
  y: 0,
  width: rootRel.width * 0.5,
  height: rootRel.height
});

// Define colors
const colors = {
  residual: globalColors.darkGrey,
  neuron: globalColors.grey,
  feature: globalColors.blue,
  token: globalColors.lightBlue,
  connection: globalColors.deepBlue,
  attribution: globalColors.deepBlue,
  background: '#FFFFFF'
};

// Helper function to create a layer
function createLayer(rel, left, top, layerNum) {
  const layerGroup = rel.append('g').at({ left, top });
  
  // Layer label
  layerGroup.append('text')
    .attr('x', 0)
    .attr('y', 0)
    .attr('text-anchor', 'end')
    .attr('dominant-baseline', 'middle')
    .attr('font-size', '14px')
    .attr('font-weight', 'bold')
    .text(`Layer ${layerNum}`);
  
  return layerGroup;
}

// Helper function to create residual stream
function createResidualStream(rel, left, top, heightFrac = 1) {
  // Main residual line (full height within this subregion)
  RelSVG.line(
    rel,
    { left: left, top: heightFrac },
    { left: left, top: top},
    { stroke: colors.residual, 'stroke-width': 3, arrowEnd: true, arrowScale: 0.5 },
  );
}

// Helper function to create addition nodes
function createAdditionNodes(rel, left, top, layerTopFracs) {
  const additionNodes = [];
  layerTopFracs.forEach((topFrac) => {
    const additionNode = rel.append('circle')
      .attr('cx', left * rel.width)
      .attr('cy', (topFrac + top) * rel.height)
      .attr('r', 12)
      .attr('fill', colors.residual);
    rel.append('text')
      .attr('x', left * rel.width)
      .attr('y', (topFrac + top) * rel.height + 6)
      .attr('text-anchor', 'middle')
      .attr('font-size', '20px')
      .attr('fill', 'white')
      .attr('font-weight', 'bold')
      .text('+');
    additionNodes.push(additionNode);
  });
  return additionNodes;
}

// Helper function to create neuron box
function createNeuronBox(rel, left, top, width, height) {
  const widthPx = width * rel.width;
  const heightPx = height * rel.height;
  console.log(left, top, widthPx, heightPx)
  const neuronGroup = rel.append('g').at({ left: left, top: top, width: widthPx, height: heightPx });

  // Box
  neuronGroup.append('rect')
    .attr('width', widthPx)
    .attr('height', heightPx)
    .attr('fill', colors.neuron)
    .attr('stroke', globalColors.darkGrey)
    .attr('stroke-width', 2)
    .attr('rx', 5);
  
  // Label
  neuronGroup.append('text')
    .attr('x', widthPx / 2)
    .attr('y', -5)
    .attr('text-anchor', 'middle')
    .attr('font-size', '10px')
    .text('Neuron');
  
  // Neuron circles
  for (let i = 0; i < 4; i++) {
    neuronGroup.append('rect')
      .attr('x', (0.24 * (i + 1) - 0.17) * widthPx)
      .attr('y', 0.29 * heightPx)
      .attr('width', 0.14 * widthPx)
      .attr('height', 0.42 * heightPx)
      .attr('fill', colors.neuron)
      .attr('stroke', globalColors.darkGrey)
      .attr('stroke-width', 1.8)
      .attr('rx', 3);
  }
  
  return neuronGroup;
}

// Helper function to create feature box
function createFeatureBox(rel, x, y, width, height) {
  const widthPx = width * rel.width;
  const heightPx = height * rel.height;
  const featureGroup = rel.append('g').at({ left: x, top: y, width: widthPx, height: heightPx });
  
  // Box
  featureGroup.append('rect')
    .attr('width', widthPx)
    .attr('height', heightPx)
    .attr('fill', colors.feature)
    .attr('stroke', globalColors.deepBlue)
    .attr('stroke-width', 2)
    .attr('rx', 5);
  
  // Label
  featureGroup.append('text')
    .attr('x', widthPx / 2)
    .attr('y', -5)
    .attr('text-anchor', 'middle')
    .attr('font-size', '10px')
    .text('Feature');
  
  // Feature circles
  for (let i = 0; i < 6; i++) {
    featureGroup.append('circle')
      .attr('cx', (i + 1) / 7 * widthPx)
      .attr('cy', heightPx / 2)
      .attr('r', 0.23 * heightPx)
      .attr('fill', globalColors.grey)
      .attr('stroke', globalColors.darkGrey)
      .attr('stroke-width', 1.5);
  }
  
  return featureGroup;
}

// Create the Replacement Model (left side)
function createReplacementModel() {
  // Relative vertical positions for layers within leftRel
  const layerTopFracs = [0.22, 0.47, 0.72];
  const residualLeftFrac = 0.12;
  const residualTopFrac = 0.12;
  // Title
  leftRel.append('text').at({ left: 0., top: 0.03 })
    .attrs({ 'text-anchor': 'start', 'font-size': 18, 'font-weight': 'bold' })
    .setText('Replacement Model');
  leftRel.append('text').at({ left: 0., top: 0.08 })
    .attrs({ 'text-anchor': 'start', 'font-size': 16, fill: '#666' })
    .setText('Replaces transformer model neurons with more interpretable features.');

  // Residual stream and addition nodes
  createResidualStream(leftRel, residualLeftFrac, residualTopFrac, 0.95);
  additionNodes = createAdditionNodes(leftRel, residualLeftFrac, residualTopFrac, layerTopFracs.map(frac => frac - residualTopFrac));

  // Create layers
  const layers = [];
  const neuronBoxes = [];
  const featureBoxes = [];
  layerTopFracs.forEach((topFrac, i) => {
    const layer = createLayer(leftRel, 0.07, topFrac, i + 1);
    layers.push(layer);
    
    // Neuron and Feature boxes (fixed pixel sizes for consistency)
    const neuronBox = createNeuronBox(leftRel, 0.18, topFrac + 0.08, 0.18, 0.06);
    const featureBox = createFeatureBox(leftRel, 0.5, topFrac + 0.08, 0.3, 0.06);
    neuronBoxes.push(neuronBox);
    featureBoxes.push(featureBox);

    RelSVG.line(leftRel,
      { left: residualLeftFrac, top: layerTopFracs[i] + 0.2 },
      neuronBox.getBottom(),
      { stroke: colors.residual, 'stroke-width': 2 }
    );
    
    // Connect neuron to feature
    RelSVG.line(leftRel,
      { left: residualLeftFrac, top: layerTopFracs[i] + 0.2 },
      featureBox.getBottom(),
      { stroke: colors.connection, 'stroke-width': 2 }
    );
  });

  for (let i = 0; i < layerTopFracs.length - 1; i++) {
    for (let j = i; j < layerTopFracs.length; j++) {
      RelSVG.line(leftRel,
        neuronBoxes[i].getTop(),
        neuronBoxes[j].getBottom(),
        { stroke: colors.connection, 'stroke-width': 2 }
      );
    }
  }
}

// Create the Attribution Graph (right side)
function createAttributionGraph() {
  // Relative positions within rightRel
  const layerTopFracs = [0.12, 0.42, 0.72];
  const tokenLeftFracs = [0.0, 0.2, 0.4, 0.6];
  
  // Title
  rightRel.append('text').at({ left: 0., top: 0.03 })
    .attrs({ 'text-anchor': 's', 'font-size': 18, 'font-weight': 'bold' })
    .setText('Attribution Graph');
  const attribDesc = rightRel.append('text').at({ left: 0., top: 0.08 })
    .attrs({ 'text-anchor': 'start', 'font-size': 16, fill: '#666' })
    .setText('Depicts influence of features on one another, allowing us to trace intermediate steps the model uses to produce its output.');
  // Wrap to rightRel width, 14px line height
  RelSVG.wrapText(attribDesc, rightRel.width, 16);
  
  // Create layers
  const layers = [];
  layerTopFracs.forEach((topFrac, i) => {
    const layer = createLayer(rightRel, 0.25, topFrac, i + 1);
    layers.push(layer);
    
    // Create feature nodes for each token
    tokenLeftFracs.forEach((leftFrac, tokenIndex) => {
      const isActive = (i === 0 && tokenIndex === 0) || 
                      (i === 1 && tokenIndex === 1) || 
                      (i === 2 && tokenIndex === 2);
      
      rightRel.append('circle').at({ left: 0.25 + leftFrac, top: topFrac })
        .attrs({ r: 6, fill: (isActive ? colors.token : colors.neuron), stroke: '#666' });
    });
  });
  
  // Create embeddings layer
  const embeddingsTop = 0.82;
  const embeddingsGroup = rightRel.append('g').at({ left: 0.25, top: embeddingsTop });
  embeddingsGroup.append('text')
    .attr('x', 0)
    .attr('y', -10)
    .attr('text-anchor', 'middle')
    .attr('font-size', '14px')
    .attr('font-weight', 'bold')
    .text('Embeddings');
  
  // Create token nodes
  tokenLeftFracs.forEach((leftFrac, i) => {
    rightRel.append('circle').at({ left: 0.25 + leftFrac, top: embeddingsTop })
      .attrs({ r: 8, fill: colors.token });
    rightRel.append('text').at({ left: 0.25 + leftFrac, top: embeddingsTop })
      .attrs({ 'y': 25, 'text-anchor': 'middle', 'font-size': 10 })
      .setText(`Token ${i + 1}`);
  });
  
  // Create output layer
  const outputLeft = 0.25 + 0.9;
  const outputTop = 0.42;
  const outputGroup = rightRel.append('g').at({ left: outputLeft, top: outputTop });
  outputGroup.append('text')
    .attr('x', 0)
    .attr('y', -10)
    .attr('text-anchor', 'middle')
    .attr('font-size', '14px')
    .attr('font-weight', 'bold')
    .text('Output');
  outputGroup.append('circle')
    .attr('cx', 0)
    .attr('cy', 0)
    .attr('r', 8)
    .attr('fill', colors.token);
  
  // Create connections
  // General network connections (light grey)
  for (let layer = 0; layer < layerTopFracs.length - 1; layer++) {
    for (let fromToken = 0; fromToken < tokenLeftFracs.length; fromToken++) {
      for (let toToken = 0; toToken < tokenLeftFracs.length; toToken++) {
        RelSVG.line(rightRel,
          { left: 0.25 + tokenLeftFracs[fromToken], top: layerTopFracs[layer] },
          { left: 0.25 + tokenLeftFracs[toToken], top: layerTopFracs[layer + 1] },
          { stroke: colors.neuron, 'stroke-width': 0.5, opacity: 0.3 }
        );
      }
    }
  }
  
  // Attribution paths (dark brown, thick)
  // Path 1: Token 1 -> Layer 1 -> Layer 2 -> Layer 3 -> Output
  const attributionPath1 = [
    { left: 0.25 + tokenLeftFracs[0], top: embeddingsTop },
    { left: 0.25 + tokenLeftFracs[0], top: layerTopFracs[0] },
    { left: 0.25 + tokenLeftFracs[1], top: layerTopFracs[1] },
    { left: 0.25 + tokenLeftFracs[2], top: layerTopFracs[2] },
    { left: outputLeft, top: layerTopFracs[1] }
  ];
  for (let i = 0; i < attributionPath1.length - 1; i++) {
    RelSVG.line(rightRel, attributionPath1[i], attributionPath1[i + 1],
      { stroke: colors.attribution, 'stroke-width': 3 }
    );
  }
  
  // Path 2: Token 3 -> Layer 1 -> Layer 2 -> Layer 3 -> Output
  const attributionPath2 = [
    { left: 0.25 + tokenLeftFracs[2], top: embeddingsTop },
    { left: 0.25 + tokenLeftFracs[2], top: layerTopFracs[0] },
    { left: 0.25 + tokenLeftFracs[2], top: layerTopFracs[1] },
    { left: 0.25 + tokenLeftFracs[2], top: layerTopFracs[2] },
    { left: outputLeft, top: layerTopFracs[1] }
  ];
  for (let i = 0; i < attributionPath2.length - 1; i++) {
    RelSVG.line(rightRel, attributionPath2[i], attributionPath2[i + 1],
      { stroke: colors.attribution, 'stroke-width': 3 }
    );
  }
}

// Initialize the visualization
function init() {
  createReplacementModel();
  createAttributionGraph();
}

// Run when the page loads
if (typeof d3 !== 'undefined') {
  init();
} else {
  // Load D3.js if not already available
  const script = document.createElement('script');
  script.src = 'https://d3js.org/d3.v7.min.js';
  script.onload = init;
  document.head.appendChild(script);
}
