// D3.js implementation of Transformer Model Diagrams
// Replicates the Replacement Model and Attribution Graph from the image

// Set up the SVG container (absolute canvas)
const WIDTH = 1200;
const HEIGHT = 800;
// Create SVG and a relative container spanning the drawable area
const svg = d3
  .select("#visualization")
  .append("svg")
  .attr("width", WIDTH)
  .attr("height", HEIGHT);

// Layered groups to manage z-order
const wholeScreen = svg.append("g").attr("transform", `translate(0,0)`);
const layer = {
  bars: wholeScreen.append('g').attr('class', 'layer-bars'),
  nodes: wholeScreen.append('g').attr('class', 'layer-nodes'),
  overlays: wholeScreen.append('g').attr('class', 'layer-overlays')
};

// Define colors
const nodeColor = "#f5f5dc"; // Light beige/tan
const arrowColor = "#8b4513"; // Dark reddish-brown
const barColor = "#e0e0e0"; // Light gray
const textColor = "#333"; // Dark gray

// Helper: add text with a blue background box clipped to the bar bounds
function addTextWithBackground(parent, text, x, y, barGroup, opts = {}) {
  const paddingX = opts.paddingX || 8;
  const paddingY = opts.paddingY || 4;
  const cornerR = opts.cornerR || 4;
  const bgColor = (typeof globalColors !== 'undefined' && globalColors.blue) ? globalColors.blue : '#90cbfc';

  // barGroup should be the group that contains the rect (e.g. topBar)
  const barRect = barGroup.select('rect').node();
  const barBBox = barRect ? barRect.getBBox() : { x: 0, y: 0, width: Infinity, height: Infinity };

  const label = parent.append('g');
  const t = label.append('text')
    .attr('x', x)
    .attr('y', y)
    .attr('font-family', 'Arial, sans-serif')
    .attr('font-size', opts.fontSize || 16)
    .attr('text-anchor', opts.textAnchor || 'start')
    .attr('fill', textColor)
    .text(text);

  // ensure browser computed layout so getBBox gives correct sizes
  const bb = t.node().getBBox();

  let rectX = Math.max(bb.x - paddingX, barBBox.x);
  let rectY = Math.max(bb.y - paddingY, barBBox.y);
  let rectW = Math.min(bb.width + paddingX * 2, barBBox.x + barBBox.width - rectX);
  let rectH = Math.min(bb.height + paddingY * 2, barBBox.y + barBBox.height - rectY);

  // If clamp made the width or height non-positive, expand it so label remains visible
  if (rectW <= 0) rectW = bb.width + paddingX * 2;
  if (rectH <= 0) rectH = bb.height + paddingY * 2;

  label.insert('rect', 'text')
    .attr('x', rectX)
    .attr('y', rectY)
    .attr('width', Math.max(0, rectW))
    .attr('height', Math.max(0, rectH))
    .attr('rx', cornerR)
    .attr('fill', bgColor)
    .attr('stroke', 'none');

  // bring label on top
  if (typeof label.raise === 'function') label.raise();
  return label;
}


// Define global position constants
const POS48 = 250; // Queen symbol center position
const POS52 = 400; // King symbol center position
const POS34 = 150; // Output text center position

// Define positions
const positions = {
  topBar: { x: 50, y: 50, width: 400, height: 40 },
  bottomBar: { x: 50, y: 700, width: 400, height: 40 },
  Check: { x: POS34, y: 200, width: 80, height: 50 },
  MyQ: { x: POS48, y: 500, width: 80, height: 50 },
  OpponentK: { x: POS52, y: 500, width: 120, height: 50 },
  Threaten: { x: POS34, y: 350, width: 100, height: 60 }
};

// Create top bar
const topBar = layer.bars.append("g").attr("class", "top-bar");
topBar
  .append("rect")
  .attr("x", positions.topBar.x)
  .attr("y", positions.topBar.y)
  .attr("width", positions.topBar.width)
  .attr("height", positions.topBar.height)
  .attr("fill", barColor)
  .attr("stroke", "#ccc")
  .attr("stroke-width", 1)
  .attr("rx", 5);

addTextWithBackground(topBar, "[Output]", positions.topBar.x + 20, positions.topBar.y + 25, topBar);
// Primary move label (store group for center alignment)
const a2c4Group = addTextWithBackground(topBar, "'a2c4'", positions.topBar.x + 140, positions.topBar.y + 25, topBar);
a2c4Group.select('text').attr('font-weight', 'bold');
// Plain percentage text above, centered relative to a2c4 text
const a2c4BBox = a2c4Group.select('text').node().getBBox();
const a2c4CenterX = a2c4BBox.x + a2c4BBox.width / 2;
topBar.append('text')
  .attr('x', a2c4CenterX)
  .attr('y', positions.topBar.y - 15)
  .attr('font-family', 'Arial, sans-serif')
  .attr('font-size', 12)
  .attr('fill', textColor)
  .attr('text-anchor', 'middle')
  .text('64.39% -> 8.15%');
const c2c1qGroup = addTextWithBackground(topBar, "'c2c1q'", positions.topBar.x + 280, positions.topBar.y + 25, topBar);
c2c1qGroup.select('text').attr('font-weight', 'bold');
const c2c1qBBox = c2c1qGroup.select('text').node().getBBox();
const c2c1qCenterX = c2c1qBBox.x + c2c1qBBox.width / 2;
topBar.append('text')
  .attr('x', c2c1qCenterX)
  .attr('y', positions.topBar.y - 15)
  .attr('font-family', 'Arial, sans-serif')
  .attr('font-size', 12)
  .attr('fill', textColor)
  .attr('text-anchor', 'middle')
  .text('0.71% -> 45.17%');

// Create bottom bar
const bottomBar = layer.bars.append("g").attr("class", "bottom-bar");
bottomBar
  .append("rect")
  .attr("x", positions.bottomBar.x)
  .attr("y", positions.bottomBar.y)
  .attr("width", positions.bottomBar.width)
  .attr("height", positions.bottomBar.height)
  .attr("fill", barColor)
  .attr("stroke", "#ccc")
  .attr("stroke-width", 1)
  .attr("rx", 5);

addTextWithBackground(bottomBar, "[blank]", POS34, positions.bottomBar.y + 25, bottomBar, { textAnchor: 'middle' });
addTextWithBackground(bottomBar, "♛", POS48, positions.bottomBar.y + 25, bottomBar, { textAnchor: 'middle' });
addTextWithBackground(bottomBar, "♔", POS52, positions.bottomBar.y + 25, bottomBar, { textAnchor: 'middle' });

// --- Labels under bottom bar items (center-aligned) ---
layer.overlays.append('text')
  .attr('x', POS34)
  .attr('y', positions.bottomBar.y + 65)
  .attr('font-family', 'Arial, sans-serif')
  .attr('font-size', 12)
  .attr('fill', textColor)
  .attr('text-anchor', 'middle')
  .text('POS34');

layer.overlays.append('text')
  .attr('x', POS48)
  .attr('y', positions.bottomBar.y + 65)
  .attr('font-family', 'Arial, sans-serif')
  .attr('font-size', 12)
  .attr('fill', textColor)
  .attr('text-anchor', 'middle')
  .text('POS48');

layer.overlays.append('text')
  .attr('x', POS52)
  .attr('y', positions.bottomBar.y + 65)
  .attr('font-family', 'Arial, sans-serif')
  .attr('font-size', 12)
  .attr('fill', textColor)
  .attr('text-anchor', 'middle')
  .text('POS52');

// Function to create stacked node effect (x, y are center coordinates)
function createStackedNode(container, centerX, centerY, width, height, text, id) {
  const nodeGroup = container.append("g").attr("class", `node ${id}`);
  
  // Calculate top-left corner from center coordinates
  const x = centerX - width / 2;
  const y = centerY - height / 2;
  
  // Create stacked rectangles for depth effect
  for (let i = 0; i < 3; i++) {
    nodeGroup
      .append("rect")
      .attr("x", x + i * 2)
      .attr("y", y + i * 2)
      .attr("width", width)
      .attr("height", height)
      .attr("fill", nodeColor)
      .attr("stroke", "#ddd")
      .attr("stroke-width", 1)
      .attr("rx", 8);
  }
  
  // Add text at center
  nodeGroup
    .append("text")
    .attr("x", centerX)
    .attr("y", centerY)
    .attr("font-family", "Arial, sans-serif")
    .attr("font-size", "12")
    .attr("fill", textColor)
    .attr("text-anchor", "middle")
    .attr("dominant-baseline", "middle")
    .text(text);
  
  // Add hover effect
  nodeGroup
    .style("cursor", "pointer")
    .on("mouseenter", function() {
      d3.select(this).selectAll("rect")
        .transition()
        .duration(200)
        .attr("fill", "#f0f0e0");
    })
    .on("mouseleave", function() {
      d3.select(this).selectAll("rect")
        .transition()
        .duration(200)
        .attr("fill", nodeColor);
    });
  
  return nodeGroup;
}

// Create nodes
const CheckNode = createStackedNode(
  layer.nodes,
  positions.Check.x,
  positions.Check.y,
  positions.Check.width,
  positions.Check.height,
  "Check",
  "check"
);
// Helper to make a node visually semi-transparent without dimming its label.
// We hide the shadow layers and only keep the topmost card visible,
// then apply per-rect fill/stroke opacity to avoid text transparency.
function setNodeOpacity(node, opacity) {
  const rects = node.selectAll("rect");
  const rectCount = rects.size();
  rects.each(function(_, i, nodes) {
    const r = d3.select(this);
    if (i < rectCount - 1) {
      // Hide background offset layers
      r.attr("fill-opacity", 0).attr("stroke-opacity", 0);
    } else {
      // Apply target opacity to the visible card
      r.attr("fill-opacity", opacity).attr("stroke-opacity", opacity);
    }
  });
  // Also dim the label text itself
  node.selectAll("text").attr("opacity", opacity);
}
setNodeOpacity(CheckNode, 0.6);

const MyQNode = createStackedNode(
  layer.nodes,
  positions.MyQ.x,
  positions.MyQ.y,
  positions.MyQ.width,
  positions.MyQ.height,
  "My Queen",
  "my-queen"
);
setNodeOpacity(MyQNode, 0.6);

// Add a yellow background, blue text label "-2x" at the top-left of MyQ node
const myQLabelGroup = layer.overlays.append("g").attr("class", "myq-top-left-label");
const myQLabelX = positions.MyQ.x - positions.MyQ.width / 2 - 10;
const myQLabelY = positions.MyQ.y - positions.MyQ.height / 2 - 10;
const myQText = myQLabelGroup
  .append("text")
  .attr("x", myQLabelX)
  .attr("y", myQLabelY)
  .attr("font-family", "Arial, sans-serif")
  .attr("font-size", 12)
  .attr("fill", (typeof globalColors !== 'undefined' && globalColors.deepBlue) ? globalColors.deepBlue : "#2f63b4")
  .text("-2x");
const myQTextBox = myQText.node().getBBox();
const myQPadX = 6, myQPadY = 3;
myQLabelGroup
  .insert("rect", "text")
  .attr("x", myQTextBox.x - myQPadX)
  .attr("y", myQTextBox.y - myQPadY)
  .attr("width", myQTextBox.width + myQPadX * 2)
  .attr("height", myQTextBox.height + myQPadY * 2)
  .attr("rx", 3)
  .attr("fill", "#ffe082")
  .attr("stroke", "none");

const ThreatenNode = createStackedNode(
  layer.nodes,
  positions.Threaten.x,
  positions.Threaten.y,
  positions.Threaten.width,
  positions.Threaten.height,
  "Threaten",
  "threaten"
);
setNodeOpacity(ThreatenNode, 0.6);

const OpponentKNode = createStackedNode(
  layer.nodes,
  positions.OpponentK.x,
  positions.OpponentK.y,
  positions.OpponentK.width,
  positions.OpponentK.height,
  "Opponent's King",
  "opponent-king"
);

// --- Side labels for nodes ---
// Threaten node right-side label
layer.overlays.append('text')
  .attr('x', positions.Threaten.x + positions.Threaten.width / 2 + 12)
  .attr('y', positions.Threaten.y)
  .attr('font-family', 'Arial, sans-serif')
  .attr('font-size', 12)
  .attr('fill', textColor)
  .attr('dominant-baseline', 'middle')
  .text('-36.8%');

// Check node right-side label
layer.overlays.append('text')
  .attr('x', positions.Check.x + positions.Check.width / 2 + 12)
  .attr('y', positions.Check.y)
  .attr('font-family', 'Arial, sans-serif')
  .attr('font-size', 12)
  .attr('fill', textColor)
  .attr('dominant-baseline', 'middle')
  .text('-48.2%');

// Function to create arrows
function createArrow(fromX, fromY, toX, toY, id) {
  const arrowGroup = layer.overlays.append("g").attr("class", `arrow ${id}`);
  
  // Arrow line
  arrowGroup
    .append("line")
    .attr("x1", fromX)
    .attr("y1", fromY)
    .attr("x2", toX)
    .attr("y2", toY)
    .attr("stroke", arrowColor)
    .attr("stroke-width", 2)
    .attr("marker-end", "url(#arrowhead)");
  
  return arrowGroup;
}

// Define arrow marker
svg.append("defs")
  .append("marker")
  .attr("id", "arrowhead")
  .attr("viewBox", "0 0 10 10")
  .attr("refX", 9)
  .attr("refY", 3)
  .attr("markerWidth", 6)
  .attr("markerHeight", 6)
  .attr("orient", "auto")
  .append("path")
  .attr("d", "M 0 0 L 10 3 L 0 6 z")
  .attr("fill", arrowColor);

// Create arrows
// From bottom bar to nodes
createArrow(
  POS48, // Queen symbol center
  positions.bottomBar.y,
  positions.MyQ.x, // MyQ center x
  positions.MyQ.y + positions.MyQ.height / 2, // MyQ bottom
  "queen-arrow"
);

createArrow(
  POS52, // King symbol center
  positions.bottomBar.y,
  positions.OpponentK.x, // OpponentK center x
  positions.OpponentK.y + positions.OpponentK.height / 2, // OpponentK bottom
  "king-arrow"
);

// From OpponentK node to Threaten node
createArrow(
  positions.OpponentK.x, // OpponentK center x
  positions.OpponentK.y - positions.OpponentK.height / 2, // OpponentK top
  positions.Threaten.x, // Threaten center x
  positions.Threaten.y + positions.Threaten.height / 2, // Threaten bottom
  "opponent-king-to-threaten"
);

// From MyQ to Threaten node
createArrow(
  positions.MyQ.x, // MyQ center x
  positions.MyQ.y - positions.MyQ.height / 2, // MyQ top
  positions.Threaten.x, // Threaten center x
  positions.Threaten.y + positions.Threaten.height / 2, // Threaten bottom
  "my-queen-to-threaten"
);

createArrow(
  positions.Threaten.x, // Threaten center x
  positions.Threaten.y - positions.Threaten.height / 2, // Threaten top
  positions.Check.x, // Check center x
  positions.Check.y + positions.Check.height / 2, // Check bottom
  "threaten-to-check"
);

// From Check node to top bar
createArrow(
  positions.Check.x, // Check center x
  positions.Check.y - positions.Check.height / 2, // Check top
  positions.topBar.x + POS34, // Output text center
  positions.topBar.y + positions.topBar.height,
  "check-to-output"
);

// Add explanatory text on the right side
const notesGroup = wholeScreen.append("g").attr("class", "notes");

notesGroup
  .append("text")
  .attr("x", 600)
  .attr("y", 200)
  .attr("font-family", "Arial, sans-serif")
  .attr("font-size", "12")
  .attr("fill", textColor)
  .attr("font-style", "italic")
  .text("Note: positions of boxes are chosen for convenience")
  .append("tspan")
  .attr("x", 600)
  .attr("dy", 16)
  .text("and do not necessarily correspond to token or layer positions");

notesGroup
  .append("text")
  .attr("x", 600)
  .attr("y", 500)
  .attr("font-family", "Arial, sans-serif")
  .attr("font-size", "12")
  .attr("fill", textColor)
  .attr("font-style", "italic")
  .text("Hover over nodes for detailed feature visualizations.")
  .append("tspan")
  .attr("x", 600)
  .attr("dy", 16)
  .text("Select a feature to view in the top bar after hovering");

// Add cursor icon over the OpponentK node
const cursorGroup = wholeScreen.append("g").attr("class", "cursor");
cursorGroup
  .append("path")
  .attr("d", "M 350 500 L 360 500 L 365 510 L 355 508 Z")
  .attr("fill", "white")
  .attr("stroke", "black")
  .attr("stroke-width", 1);

console.log("Diagram created successfully!");
