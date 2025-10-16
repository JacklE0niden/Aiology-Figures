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

// Define colors
const colors = {
  residual: globalColors.darkGrey,
  neuron: globalColors.grey,
  neuron_lorsa: globalColors.lightGrey,
  feature: globalColors.blue,
  token: globalColors.lightBlue,
  connection: globalColors.deepBlue,
  attribution: globalColors.deepBlue,
  background: '#FFFFFF'
};

// Helper function to create a layer
function createLayer(rel, left, top, layerNum) {
  const layerGroup = rel.append('g').attr('transform', `translate(${left},${top})`);
  
  if (layerNum % 2 === 0) {
    // Layer label
    layerGroup.append('text')
      .attr('x', 0)
      .attr('y', 0)
      .attr('text-anchor', 'end')
      .attr('dominant-baseline', 'middle')
      .attr('font-size', '12px')
      .text(`Attn.`);
  }
  else {
    // Layer label
    layerGroup.append('text')
      .attr('x', 0)
      .attr('y', 0)
      .attr('text-anchor', 'end')
      .attr('dominant-baseline', 'middle')
      .attr('font-size', '12px')
      .text(`MLP`);
  }
  return layerGroup;
}
// Helper function to create neuron box
let Neuron_id = 0;
function createNeuronBox(rel, left, top, width, height) {
  const neuronGroup = rel.append('g').attr('transform', `translate(${left},${top})`);
  console.log(Neuron_id)
  Neuron_id += 1;

  if (Neuron_id % 2 === 0) {
    // Box
    neuronGroup.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', colors.neuron)
      .attr('stroke', globalColors.darkGrey)
      .attr('stroke-width', 2)
      .attr('rx', 5)
    
    // Neuron rects
    const neuronSize = 0.4 * height;
    const horizontalSpace = width - 4 * neuronSize;
    const leftOffset = 0.25 * horizontalSpace;
    for (let i = 0; i < 4; i++) {
      neuronGroup.append('rect')
        .attr('x', leftOffset + i * (neuronSize + horizontalSpace / 6))
        .attr('y', 0.3 * height)
        .attr('width', neuronSize)
        .attr('height', neuronSize)
        .attr('fill', colors.neuron)
        .attr('stroke', globalColors.darkGrey)
        .attr('stroke-width', 1.8)
        .attr('rx', 3)
        .attr('class', `neuron-rect-layer-${i}`)
      }
  }
  else {
    // Box
    neuronGroup.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', colors.neuron_lorsa)
      .attr('stroke', globalColors.darkGrey)
      .attr('stroke-width', 2)
      .attr('rx', 5)
    
    // Neuron rects
    const neuronSize = 0.4 * height;
    const horizontalSpace = width - 4 * neuronSize;
    const leftOffset = 0.25 * horizontalSpace;
    for (let i = 0; i < 4; i++) {
      neuronGroup.append('rect')
        .attr('x', leftOffset + i * (neuronSize + horizontalSpace / 6))
        .attr('y', 0.3 * height)
        .attr('width', neuronSize)
        .attr('height', neuronSize)
        .attr('fill', colors.neuron_lorsa)
        .attr('stroke', globalColors.darkGrey)
        .attr('stroke-width', 1.8)
        .attr('rx', 3)
        .attr('class', `neuron-rect-layer-${i}`)
      }
  }
  return neuronGroup;
}
// Helper function to create neuron box
let Neuron_id_right = 0;
function createNeuronBoxRight(rel, left, top, width, height) {
  const neuronGroup = rel.append('g').attr('transform', `translate(${left},${top})`);
  console.log(Neuron_id_right)
  Neuron_id_right += 1;

  if (Neuron_id % 2 === 0) {
    // Box
    neuronGroup.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', colors.neuron)
      .attr('stroke', globalColors.darkGrey)
      .attr('stroke-width', 2)
      .attr('rx', 5)
    
    // Neuron rects
    const neuronSize = 0.4 * height;
    const horizontalSpace = width - 4 * neuronSize;
    const leftOffset = 0.25 * horizontalSpace;
    for (let i = 0; i < 4; i++) {
      neuronGroup.append('rect')
        .attr('x', leftOffset + i * (neuronSize + horizontalSpace / 6))
        .attr('y', 0.3 * height)
        .attr('width', neuronSize)
        .attr('height', neuronSize)
        .attr('fill', colors.neuron)
        .attr('stroke', globalColors.darkGrey)
        .attr('stroke-width', 1.8)
        .attr('rx', 3)
        .attr('class', `neuron-rect-layer-${i}`)
      }
  }
  else {
    // Box
    neuronGroup.append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', colors.neuron_lorsa)
      .attr('stroke', globalColors.darkGrey)
      .attr('stroke-width', 2)
      .attr('rx', 5)
    
    // Neuron rects
    const neuronSize = 0.4 * height;
    const horizontalSpace = width - 4 * neuronSize;
    const leftOffset = 0.25 * horizontalSpace;
    for (let i = 0; i < 4; i++) {
      neuronGroup.append('rect')
        .attr('x', leftOffset + i * (neuronSize + horizontalSpace / 6))
        .attr('y', 0.3 * height)
        .attr('width', neuronSize)
        .attr('height', neuronSize)
        .attr('fill', colors.neuron_lorsa)
        .attr('stroke', globalColors.darkGrey)
        .attr('stroke-width', 1.8)
        .attr('rx', 3)
        .attr('class', `neuron-rect-layer-${i}`)
      }
  }
  return neuronGroup;
}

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

const layerTopFracs = [0.2, 0.4, 0.6, 0.8];
// const layerTopFracs = [0.25, 0.5, 0.75];
const leftside = svg.append('g').attr('transform', 'translate(0,0)');
// const leftside = svg.append('g').attr('transform', 'translate(0,0)');

// Create the Replacement Model (left side)
function createReplacementModel() {
  const { x, y } = coordinates(0.5 * WIDTH, HEIGHT);
  // Relative vertical positions for layers within leftside
  
  const residualLeftFrac = 0.12;
  const residualRightFrac = 0.42;
  const residualTopFrac = 0.12;
  // Title
  leftside.append('text')
    .attr('x', x(0.))
    .attr('y', y(0.04))
    .attr('text-anchor', 'start')
    .attr('font-size', 18)
    .attr('font-weight', 'bold')
    .text('Full Sparse Replacement Model');
  leftside.append('text')
    .attr('x', x(0.))
    .attr('y', y(0.10))
    .attr('text-anchor', 'start')
    .attr('font-size', 16)
    .attr('fill', '#666')
    .text('Replaces transformer model neurons with more interpretable features.');

  // Residual stream and addition nodes
  line(
    leftside,
    { x: x(residualLeftFrac), y: y(0.98) },
    { x: x(residualLeftFrac), y: y(residualTopFrac) },
    {
      stroke: colors.residual,
      strokeWidth: 3,
      arrowEnd: true,
      arrowSize: 10
    }
  );
  // Residual stream and addition nodes for right side
  line(
    leftside,
    { x: x(residualRightFrac), y: y(0.98) },
    { x: x(residualRightFrac), y: y(residualTopFrac) },
    {
      stroke: colors.residual,
      strokeWidth: 3,
      arrowEnd: true,
      arrowSize: 10
    }
  );

  const circles = leftside
    .appendMany('circle.residual-circle', layerTopFracs)
    .attr('cx', d => x(residualLeftFrac))
    .attr('cy', d => y(d))
    .attr('r', 12)
    .attr('fill', colors.residual);

  leftside
    .appendMany('text.residual-text', layerTopFracs)
    .attr('x', d => x(residualLeftFrac))
    .attr('y', d => y(d) + 6)
    .attr('text-anchor', 'middle')
    .attr('font-size', '20px')
    .attr('fill', 'white')
    .attr('font-weight', 'bold')
    .text('+');
  
  const circlesRight = leftside
    .appendMany('circle.residual-right-circle', layerTopFracs)
    .attr('cx', d => x(residualRightFrac))
    .attr('cy', d => y(d))
    .attr('r', 12)
    .attr('fill', colors.residual);
  
  leftside
    .appendMany('text.residual-right-text', layerTopFracs)
    .attr('x', d => x(residualRightFrac))
    .attr('y', d => y(d) + 6)
    .attr('text-anchor', 'middle')
    .attr('font-size', '20px')
    .attr('fill', 'white')
    .attr('font-weight', 'bold')
    .text('+');

  // Create layers
  const layers = [];
  const layersRight = [];
  const neuronBoxes = [];
  const neuronBoxesRight = [];
  const featureBoxes = [];
  const boxOffset = 0.03;
  const boxHeight = 0.08;

  const connectionOffset = x(0.02);
  layerTopFracs.forEach((topFrac, i) => {
    const layer = createLayer(
      leftside, 
      x(0.075), 
      y(topFrac + boxOffset + boxHeight / 2), 
      i + 1
    );
    layers.push(layer);

    // const layer_right = createLayer(
    //   leftside, 
    //   x(0.1), 
    //   y(topFrac + boxOffset + boxHeight / 2), 
    //   i + 1
    // );
    // layersRight.push(layer_right);
    
    // Neuron and Feature boxes (fixed pixel sizes for consistency)
    const neuronBox = createNeuronBox(
      leftside, 
      x(0.18), 
      y(topFrac + boxOffset), 
      x(0.18), 
      y(boxHeight)
    );
    neuronBoxes.push(neuronBox);

    const neuronBoxRight = createNeuronBoxRight(
      leftside, 
      x(0.18+0.3), 
      y(topFrac + boxOffset), 
      x(0.18), 
      y(boxHeight)
    );
    neuronBoxesRight.push(neuronBoxRight);

    const featureBox = createFeatureBox(
      leftside, 
      x(0.5+0.3), 
      y(topFrac + boxOffset), 
      x(0.3), 
      y(boxHeight)
    );
    // neuronBoxes.push(neuronBox);
    featureBoxes.push(featureBox);
    
    // Connect neuron to feature
    // line(leftside,
    //   { x: x(residualLeftFrac + 0.05), y: y(layerTopFracs[i] + 0.16) },
    //   getBottom(featureBox),
    //   {
    //     stroke: globalColors.deepBlue,
    //     strokeWidth: 3,
    //     middlePoints: [
    //       { x: getBottom(featureBox).x, y: y(layerTopFracs[i] + 0.16) },
    //     ],
    //     curveBeta: 30,
    //     arrowEnd: true,
    //     arrowSize: 10
    //   }
    // );

    line(leftside,
      { x: x(residualLeftFrac), y: y(layerTopFracs[i] + 0.14) },
      // add(getBottom(neuronBox), { x: connectionOffset }),
      {
        stroke: colors.residual,
        strokeWidth: 3,
        middlePoints: [
          { x: x(residualLeftFrac), y: y(layerTopFracs[i] + 0.14) },
          { x: getBottom(neuronBox).x + connectionOffset, y: y(layerTopFracs[i] + 0.14) }
        ],
        curveBeta: 80,
      }
    );

    
  });

  for (let i = layerTopFracs.length - 1; i >= 0; i--) {
    // addition nodes of contribution from lower layers
    if (i < layerTopFracs.length - 1) {
      leftside.append('circle')
        .attr('class', `decoder-addition-circle-${i}`)
        .attr('cx', () => getTop(neuronBoxesRight[i]).x + x(0.05))
        .attr('cy', d => getRight(circlesRight.nodes()[i]).y)
        .attr('r', 8)
        .attr('fill', colors.connection);

      leftside.append('text')
        .attr('class', `decoder-addition-plus-sign-${i}`)
        .attr('x', d => getTop(neuronBoxesRight[i]).x + x(0.05))
        .attr('y', d => getRight(circlesRight.nodes()[i]).y + 4)
        .attr('text-anchor', 'middle')
        .attr('font-size', '12px')
        .attr('fill', 'white')
        .attr('font-weight', 'bold')
        .text('+')
    }

    // // clt decoders
    // for (let j = i; j >= 0; j--) {
    //   line(leftside,
    //     getTop(featureBoxes[i]),
    //     { x: getTop(neuronBoxes[j]).x + x(0.03), y: getRight(circles.nodes()[j]).y },
    //     {
    //       stroke: colors.connection,
    //       strokeWidth: 3,
    //       middlePoints: [
    //         { x: getTop(featureBoxes[i]).x, y: getRight(circles.nodes()[i]).y },
    //         { x: getLeft(featureBoxes[i]).x, y: getRight(circles.nodes()[i]).y },
    //         { x: getRight(neuronBoxes[j]).x, y: getRight(circles.nodes()[j]).y },
    //       ],
    //       curveBeta: 10,
    //     }
    //   ).lower();
    // }

    // line(
    //   leftside,
    //   { x: getTop(neuronBoxes[i]).x + x(0.03), y: getRight(circles.nodes()[i]).y },
    //   { x: getLeft(neuronBoxes[i]).x, y: getRight(circles.nodes()[i]).y },
    //   {
    //     stroke: colors.connection,
    //     strokeWidth: 3,
    //   }
    // ).lower()

    // // neuronbox to res stream
    // line(leftside,
    //   add(getTop(neuronBoxes[i]), { x: connectionOffset }),
    //   getRight(circles.nodes()[i]),
    //   {
    //     stroke: colors.residual,
    //     strokeWidth: 3,
    //     middlePoints: [
    //       { x: getTop(neuronBoxes[i]).x + connectionOffset, y: getRight(circles.nodes()[i]).y },
    //     ],
    //     curveBeta: 80,
    //   }
    // );
  }

  // annotations
  // const neuronAnnotation = leftside.append('text')
  //   .attr('x', d => getCenter(leftside.selectAll('.neuron-rect-layer-3')).x)
  //   .attr('y', d => y(0.98))
  //   .attr('text-anchor', 'middle')
  //   .attr('font-size', '14px')
  //   .attr('dominant-baseline', 'middle')
  //   .text('Neuron');
  
  // line(
  //   leftside,
  //   add(getTop(neuronAnnotation), { y: -4 }),
  //   add(getBottom(leftside.selectAll('.neuron-rect-layer-3').nodes()[2]), { y: 2 }),
  //   {
  //     stroke: globalColors.darkGrey,
  //     strokeWidth: 1,
  //     arrowEnd: true
  //   }
  // )
  
  // const featureAnnotation = leftside.append('text')
  //   .attr('class', 'feature-annotation')
  //   .attr('x', d => getCenter(leftside.selectAll('.feature-circle-5')).x)
  //   .attr('y', d => y(0.98))
  //   .attr('text-anchor', 'middle')
  //   .attr('font-size', '14px')
  //   .attr('dominant-baseline', 'middle')
  //   .text('Feature');
  
  // line(
  //   leftside,
  //   add(getTop(featureAnnotation), { y: -4 }),
  //   add(getBottom(leftside.selectAll('.feature-circle-5').nodes()[2]), { y: 2 }),
  //   {
  //     stroke: globalColors.darkGrey,
  //     strokeWidth: 1,
  //     arrowEnd: true
  //   }
  // )
}

function getRelativePosition(contextIdx, layerIdx, featureIdx) {
  const topOffset = 0.195;
  const leftOffset = 0.05;
  const rightOffset = 0.15;
  const bottomOffset = 0.055;
  const yStep = (1 - topOffset - bottomOffset) / 6;
  const xStep = (1 - leftOffset - rightOffset) / 20;
  if (contextIdx === 3 && layerIdx === 4) {
    return {
      x: 1 - rightOffset,
      y: topOffset,
    }
  }
  else if (layerIdx === 0) {
    return {
      x: leftOffset + contextIdx * 6 * xStep,
      y: 1 - bottomOffset,
    }
  }
  return {
    x: leftOffset + (contextIdx * 6 + featureIdx) * xStep,
    y: topOffset + (7 - 2 * layerIdx) * yStep,
  }
}

const rightside = svg.append('g').attr('transform', `translate(${0.5 * WIDTH},0)`);
// Create the Attribution Graph (right side)
function createAttributionGraph() {
  // Relative positions within rightside
  const { x, y } = coordinates(0.5 * WIDTH, HEIGHT);
  const embeddingNodeTopFrac = 0.15;
  
  // Title
  rightside.append('text')
    .attr('x', x(0.))
    .attr('y', y(0.04))
    .attr('text-anchor', 'start')
    .attr('font-size', 18)
    .attr('font-weight', 'bold')
    .text('Attribution Graph');

  var wrap = d3.textwrap().bounds({height: 80, width: x(0.95)})
  rightside.append('text')
    .attr('x', x(0.))
    .attr('y', y(0.10))
    .attr('text-anchor', 'start')
    .attr('font-size', 16)
    .attr('fill', '#666')
    .text('Depicts influence of features on one another, allowing us to trace intermediate steps the model uses to produce its output.')
    .call(wrap);
  
  // embeddings
  for (let i = 0; i < 4; i++) {
    position = getRelativePosition(i, 0, 0);
    rightside.append('circle')
      .attr('cx', d => x(position.x))
      .attr('cy', d => y(position.y))
      .attr('r', 8)
      .attr('fill', globalColors.deepBlue);
    }

  const numNodes = [
    [0, 3, 1, 2],
    [0, 3, 3, 1],
    [0, 4, 2, 0],
    [0, 3, 2, 2]
  ];

  const activeNodes = [
    [0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0],
    [0, 1, 2],
    [1, 1, 2],
    [2, 1, 1,], [2, 1, 2],
    [3, 1, 2],
    [2, 2, 1],
    [0, 3, 1],
    [3, 3, 0],
    [3, 4, 2],
  ]

  function isActive(i, j, k) {
    return activeNodes.some(node => node[0] === i && node[1] === j && node[2] === k);
  }

  function drawLine(i0, j0, k0, i1, j1, k1) {
    bannedConnections = [
      [1, 1, 2, 3, 3, 0],
      [0, 1, 2, 3, 3, 0],
      [2, 1, 1, 3, 3, 0],
      [3, 1, 2, 3, 3, 0],
      [2, 2, 1, 3, 4, 2],
    ]
    if (bannedConnections.some(
      connection => (
        connection[0] === i0 && connection[1] === j0 && connection[2] === k0 && 
        connection[3] === i1 && connection[4] === j1 && connection[5] === k1
      )
    )) {
      return;
    }
    bothActive = isActive(i0, j0, k0) && isActive(i1, j1, k1);
    position0 = getRelativePosition(i0, j0, k0);
    position1 = getRelativePosition(i1, j1, k1);
    position0 = { x: x(position0.x), y: y(position0.y) - 4 };
    position1 = { x: x(position1.x), y: y(position1.y) + 4 };
    yDiff = position1.y - position0.y;
    line(rightside,
      position0,
      position1,
      {
        stroke: bothActive ? globalColors.deepBlue : globalColors.darkGrey,
        strokeWidth: bothActive ? 3 : 0.5,
        middlePoints: [
          { x: position0.x, y: position0.y + yDiff / 3 },
          { x: position1.x, y: position1.y - yDiff / 3 },
        ],
        curveBeta: 40,
        class: bothActive ? 'connection' : '',
        opacity: bothActive ? 1 : 0.4,
      }
    );
  }

  // layers
  for (let i = 0; i < 4; i++) {
    for (let j = 1; j < 4; j++) {
      if (numNodes[i][j] > 0) {
        for (let k = 0; k < numNodes[i][j]; k++) {
        position = getRelativePosition(i, j, k);
        rightside.append('circle')
          .attr('id', `node-${i}-${j}-${k}`)
          .attr('class', `node`)
          .attr('cx', d => x(position.x))
          .attr('cy', d => y(position.y))
          .attr('r', 8)
          .attr('fill', isActive(i, j, k) ? globalColors.deepBlue : globalColors.lightGrey)
          .attr('stroke', isActive(i, j, k) ? globalColors.deepBlue : globalColors.darkGrey)
          .attr('stroke-width', 1);
          }
      }
    }
  }

  // logit
  position = getRelativePosition(3, 4, 2);
  rightside.append('circle')
    .attr('cx', d => x(position.x))
    .attr('cy', d => y(position.y))
    .attr('r', 8)
    .attr('fill', globalColors.deepBlue);

  // embed to layer 1
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < numNodes[i][1]; k++) {
      drawLine(i, 0, 0, i, 1, k);
    }
  }

  // layer 1 to layer 2
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < numNodes[i][1]; k++) {
      for (let ii = i; ii < 4; ii++) {
        for (let kk = 0; kk < numNodes[ii][2]; kk++) {
          drawLine(i, 1, k, ii, 2, kk);
        }
      }
    }
  }
  

  // // layer 2 to layer 3
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < numNodes[i][2]; k++) {
      for (let ii = i; ii < 4; ii++) {
        for (let kk = 0; kk < numNodes[ii][3]; kk++) {
          drawLine(i, 2, k, ii, 3, kk);
        }
      }
    }
  }

  // layer 1 to layer 3
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < numNodes[i][1]; k++) {
      for (let ii = i; ii < 4; ii++) {
        for (let kk = 0; kk < numNodes[ii][3]; kk++) {
          drawLine(i, 1, k, ii, 3, kk);
        }
      }
    }
  }

  // selected nodes to logit
  drawLine(3, 1, 2, 3, 4, 2);
  
  // layer 3 to logit
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < numNodes[i][3]; k++) {
      drawLine(i, 3, k, 3, 4, 2);
    }
  }

  // layer 2 to logit
  for (let i = 0; i < 4; i++) {
    for (let k = 0; k < numNodes[i][2]; k++) {
      drawLine(i, 2, k, 3, 4, 2);
    }
  }

  

  // layer annotations
  for (let j = 1; j < 4; j++) {
    rightside.append('text')
      .attr('x', x(0.92))
      .attr('y', y(getRelativePosition(0, j, 0).y))
      .attr('text-anchor', 'start')
      .attr('font-size', '12px')
      .attr('dominant-baseline', 'middle')
      .text(`Layer ${j}`);
  }

  rightside.append('text')
      .attr('x', x(0.92))
      .attr('y', y(getRelativePosition(3, 4, 0).y))
      .attr('text-anchor', 'start')
      .attr('font-size', '12px')
      .attr('dominant-baseline', 'middle')
      .text('Output');
  
  rightside.append('text')
    .attr('x', x(0.87))
    .attr('y', y(getRelativePosition(0, 0, 0).y))
    .attr('text-anchor', 'start')
    .attr('font-size', '12px')
    .attr('dominant-baseline', 'middle')
    .text('Embeddings');
  
  // Embedding annotations
  for (let i = 0; i < 4; i++) {
    rightside.append('text')
      .attr('x', x(getRelativePosition(i, 0, 0).x))
      .attr('y', y(0.985))
      .attr('text-anchor', 'middle')
      .attr('font-size', '14px')
      .attr('dominant-baseline', 'middle')
      .text(`Token ${i}`);
  }
  
  
  rightside.selectAll('.connection').raise()
  rightside.selectAll('.node').raise()
}

function createGlobalAnnotations() {
  // dashedLines
  const { x, y } = coordinates(WIDTH, HEIGHT);
  wholeScreen = svg.append('g').attr('transform', 'translate(0,0)');
  [0.32, 0.57, 0.82].forEach(height =>  {
    line(wholeScreen,
      { x: x(0.045), y: y(height) },
      { x: x(0.95), y: y(height) },
      {
        strokeWidth: 2,
        fill: globalColors.grey,
        dasharray: '6,4',
        opacity: 0.1,
        class: 'global-annotation',
      }
    );
  })

  line(wholeScreen,
    { x: x(0.93), y: y(0.195) },
    { x: x(0.95), y: y(0.195) },
    {
      strokeWidth: 2,
      fill: globalColors.grey,
      dasharray: '6,4',
      opacity: 0.1,
      class: 'global-annotation',
    }
  );

  line(wholeScreen,
    { x: x(0.5), y: y(0.945) },
    { x: x(0.92), y: y(0.945) },
    {
      strokeWidth: 2,
      fill: globalColors.grey,
      dasharray: '6,4',
      opacity: 0.1,
      class: 'global-annotation',
    }
  );

  const leftSideFeatureAnnotation = leftside.selectAll('.feature-annotation').nodes()[0]
  const node010 = rightside.selectAll('.node').nodes().filter(d => d.id === 'node-0-1-0')[0]

  const middlePoint1 = add(getTop(leftSideFeatureAnnotation), { y: -40});

  line(
    wholeScreen,
    add(getTop(leftSideFeatureAnnotation), { y: -4 }),
    add(getBottom(node010), { y: 2 }),
    {
      stroke: globalColors.darkGrey,
      strokeWidth: 1,
      arrowEnd: true,
      middlePoints: [
        middlePoint1,
        { x: getBottomLeft(node010).x - 10, y: middlePoint1.y },
      ],
      curveBeta: 10
    }
  )
  

  wholeScreen.lower()
}
// Initialize the visualization
function init() {
  createReplacementModel();
  // createAttributionGraph();
  // createGlobalAnnotations();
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
