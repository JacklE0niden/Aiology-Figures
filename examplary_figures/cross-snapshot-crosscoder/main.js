// D3.js implementation of Transformer Model Diagrams
// Replicates the Replacement Model and Attribution Graph from the image

// Set up the SVG container (absolute canvas)
const WIDTH = 1200;
const HEIGHT = 480;

// Create SVG and a relative container spanning the drawable area
const svg = d3.select('#visualization')
  .append('svg')
  .attr('width', WIDTH)
  .attr('height', HEIGHT);

const wholeScreen = svg.append('g').attr('transform', 'translate(0,0)');

// Helper function to create feature box
function createFeatureBox(rel, x, y, width, height) {
  const featureGroup = rel.append('g').attr('transform', `translate(${x},${y})`);
  
  // Box
  featureGroup.append('rect')
    .attr('width', width)
    .attr('height', height)
    .attr('fill', colors.feature)
    .attr('stroke', globalColors.deepBlue)
    .attr('stroke-width', 2)
    .attr('rx', 5);
  
  // Feature circles
  for (let i = 0; i < 6; i++) {
    featureGroup.append('circle')
      .attr('cx', (i + 1) / 7 * width)
      .attr('cy', height / 2)
      .attr('r', 0.23 * height)
      .attr('fill', globalColors.lightGrey)
      .attr('stroke', globalColors.darkGrey)
      .attr('stroke-width', 1.5)
      .attr('class', `feature-circle-${i}`);
  }
  
  return featureGroup;
}

function createCrosscoder() {
  const { x, y } = coordinates(0.6 * WIDTH, HEIGHT);

  line(
    wholeScreen,
    { x: x(0.05), y: y(0.94) },
    { x: x(0.95), y: y(0.94) },
    {
      stroke: globalColors.darkGrey,
      strokeWidth: 2,
      arrowEnd: true,
      arrowSize: 10,
      class: 'cross-snapshot-crosscoder',
    }
  )
  wholeScreen.append('text')
    .attr('x', x(0.93))
    .attr('y', y(0.95))
    .attr('text-anchor', 'end')
    .attr('font-size', '18px')
    .attr('dominant-baseline', 'hanging')
    .attr('fill', globalColors.darkGrey)
    .attr('font-weight', '20px')
    .text('Training Snapshots');
  
  wholeScreen.append('rect')
    .attr('x', x(0.15))
    .attr('y', y(0.8))
    .attr('width', x(0.85) - x(0.15))
    .attr('height', y(0.1))
    .attr('fill', 'none')
    .attr('stroke', globalColors.darkGrey)
    .attr('stroke-width', 2)
    .attr('rx', 5);

  wholeScreen.append('text')
    .attr('x', x(0.5))
    .attr('y', y(0.85))
    .attr('text-anchor', 'middle')
    .attr('font-size', '20px')
    .attr('dominant-baseline', 'middle')
    .attr('fill', globalColors.darkGrey)
    .attr('font-weight', 'bold')
    .text('Input: The fox jumps over the lazy dog');
  
  const blockWidth = x(0.2);
  const blockStart = x(0.1);
  const blockHeight = y(0.62);
  const blockEnd = x(0.9);
  const numBlocks = 6
  const blockGap = (blockEnd - blockStart - blockWidth) / (numBlocks - 1);
  const blockX = Array.from({ length: numBlocks }, (_, i) =>
    blockStart + blockGap * (numBlocks - i - 1)
  );
  const blockY = y(0.1)
  const colorScale = getColorScale(
    startHex=globalColors.lightGrey,
    endHex=globalColors.lightBlue,
    numTicks=numBlocks
  )
  for (let i = 0; i < numBlocks; i++) {
    wholeScreen.append('rect')
      .attr('x', blockX[i])
      .attr('y', blockY)
      .attr('width', blockWidth)
      .attr('height', blockHeight)
      .attr('fill', colorScale[numBlocks - i - 1])
      .attr('stroke', globalColors.darkGrey)
      .attr('stroke-width', 2)
      .attr('rx', 5);
    wholeScreen.append('text')
      .attr('x', blockX[i] + blockWidth / 2)
      .attr('y', blockY + blockHeight / 2)
      .attr('text-anchor', 'middle')
      .attr('font-size', '18px')
      .attr('font-weight', 'bold')
      .attr('dominant-baseline', 'middle')
      .attr('fill', globalColors.darkGrey)
      .text(`Snapshot ${numBlocks - i - 1}`);
  }
}

function init() {
  createCrosscoder();
}

// Run when the page loads
if (typeof d3 !== 'undefined') {
  init();
} else {
  // Load D3.js if not already available
  const script = document.createElement('script');
  script.src = 'https://d3js.org/d3.v7.min.js';
  script.onload = init;
  document.head.pushChild(script);
}
