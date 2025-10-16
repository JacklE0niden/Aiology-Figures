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

// Initialize the visualization
function init() {
  const { x, y } = coordinates(WIDTH, HEIGHT);
  const wholeScreen = svg.append('g').attr('transform', 'translate(0,0)');
  const rightResStreamX = x(0.95);
  const leftResStreamX = x(0.05);
  const rightResStreamLine = line(
    wholeScreen,
    { x: rightResStreamX, y: y(0.98) },
    { x: rightResStreamX, y: y(0.16) },
    {
      stroke: globalColors.darkGrey,
      strokeWidth: 5,
      arrowEnd: true,
      arrowSize: 20
    }
  );

  const leftResStreamLine = line(
    wholeScreen,
    { x: leftResStreamX, y: y(0.98) },
    { x: leftResStreamX, y: y(0.16) },
    {
      stroke: globalColors.darkGrey,
      strokeWidth: 5,
      arrowEnd: true,
      arrowSize: 20
    }
  );

  const headCenterY = y(0.5);
  const headSize = y(0.15);
  const headY = headCenterY - headSize / 2;
  const headXs = [0.15, 0.25, 0.35, 0.45];

  wholeScreen.appendMany('rect.lorsa-heads', headXs)
    .attr('x', d => x(d))
    .attr('y', headY)
    .attr('width', headSize)
    .attr('height', headSize)
    .attr('fill', globalColors.blue)
    .attr('rx', 5)
    .attr('stroke', globalColors.deepBlue)
    .attr('stroke-width', 2);
    
  const neuronXs = [0.6, 0.7, 0.8];
  wholeScreen.appendMany('rect.mhsa-heads', neuronXs)
    .attr('x', d => x(d))
    .attr('y', headY + y(0.12))
    .attr('width', headSize)
    .attr('height', headSize)
    .attr('fill', globalColors.grey)
    .attr('rx', 5)
    .attr('stroke', globalColors.darkGrey)
    .attr('stroke-width', 2);
  
  // // Lorsa QK
  // const qkXPos = x(0.25) + 0.5 * headSize + 15;
  // line(
  //   wholeScreen,
  //   { x: leftResStreamX, y: y(0.9) },
  //   { x: rightResStreamX, y: y(0.9) },
  //   {
  //     stroke: globalColors.orange,
  //     strokeWidth: 5,
  //     middlePoints: [
  //       { x: leftResStreamX, y: y(0.78) },
  //       { x: rightResStreamX, y: y(0.78) }
  //     ],
  //     curveBeta: 30,
  //   }
  // );

  // wholeScreen.appendMany('rect.qkBox', [-100, 100])
  //   .attr('x', d => qkXPos - 50 / 2 + d)
  //   .attr('y', y(0.78) - 20 / 2)
  //   .attr('width', 50)
  //   .attr('height', 20)
  //   .attr('fill', globalColors.orange)
  //   .attr('stroke', globalColors.orange)
  //   .attr('stroke-width', 2)
  //   .attr('rx', 5);
  
  // wholeScreen.appendMany('text.qkText', [-100, 100])
  //   .attr('x', d => qkXPos + d)
  //   .attr('y', y(0.78) + 1)
  //   .attr('text-anchor', 'middle')
  //   .attr('dominant-baseline', 'middle')
  //   .attr('font-size', '16px')
  //   .attr('font-weight', 'bold')
  //   .attr('fill', globalColors.white)
  //   .text(d => d === -100 ? 'Wq' : 'Wk');
  
  // const qkCircle = wholeScreen.append('circle')
  //   .attr('cx', qkXPos)
  //   .attr('cy', y(0.78))
  //   .attr('r', 15)
  //   .attr('fill', globalColors.orange);
  
  // wholeScreen.append('text')
  //   .attr('x', qkXPos)
  //   .attr('y', y(0.78) + 10)
  //   .attr('text-anchor', 'middle')
  //   .attr('dominant-baseline', 'middle')
  //   .attr('font-size', '36px')
  //   // .attr('font-weight', 'bold')
  //   .attr('fill', globalColors.white)
  //   .text('*');
  
  // for (let i = 0; i < 2; i++) {
  //   const lorsaHead = wholeScreen.selectAll('.lorsa-heads').nodes()[i];
  //   const qkConnectPos = add(getBottom(lorsaHead), { x: 15 });
  //   line(
  //     wholeScreen,
  //     getCenter(qkCircle),
  //     qkConnectPos,
  //     {
  //       stroke: globalColors.orange,
  //       strokeWidth: 5,
  //       middlePoints: [
  //         { x: getCenter(qkCircle).x, y: qkConnectPos.y + 80 },
  //         { x: qkConnectPos.x, y: qkConnectPos.y + 80 },
  //       ],
  //       curveBeta: 10,
  //       arrowEnd: true,
  //       arrowSize: 10,
  //     }
  //   ).lower();
  // }
  
  for (let i = 0; i < headXs.length; i++) {
    const lorsaHead = wholeScreen.selectAll('.lorsa-heads').nodes()[i];
    const vConnectPos = add(getBottom(lorsaHead), { x: -0 });
    // Wvs
    line(
      wholeScreen,
      { x: leftResStreamX, y: y(0.85) },
      vConnectPos,
      {
        stroke: globalColors.deepBlue,
        strokeWidth: 2,
        middlePoints: [
          { x: leftResStreamX, y: y(0.75) },
          { x: vConnectPos.x, y: y(0.75) },
        ],
        curveBeta: 30,
        arrowEnd: true,
        arrowSize: 10
      }
    );
    const width = 50;

    // Wv box
    wholeScreen.append('rect')
      .attr('x', vConnectPos.x - width / 2)
      .attr('y', vConnectPos.y + y(0.07))
      .attr('width', width)
      .attr('height', 20)
      .attr('fill', globalColors.deepBlue)
      .attr('stroke', globalColors.deepBlue)
      .attr('stroke-width', 2)
      .attr('rx', 5);
    
    wholeScreen.append('text')
      .attr('x', vConnectPos.x)
      .attr('y', vConnectPos.y + y(0.07) + 11)
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'middle')
      .attr('font-size', '16px')
      .attr('font-weight', 'bold')
      .attr('fill', globalColors.white)
      .text('Wv');
  }
  
  for (let i = 0; i < headXs.length; i++) {
    const lorsaHead = wholeScreen.selectAll('.lorsa-heads').nodes()[i];
    // Active Lorsa Heads Wo
    if (i === 0 || i === headXs.length - 1) {
      const connectY = y(0.3) + (i === 0 ? 0 : 15);
      line(
        wholeScreen,
        getTop(lorsaHead),
        { x: rightResStreamX - x(0.1), y: connectY },
        {
          stroke: globalColors.deepBlue,
          strokeWidth: 2,
          middlePoints: [
            { x: getTop(lorsaHead).x, y: connectY },
          ],
          curveBeta: 30,
        }
      );
      const height = 20;
      wholeScreen.append('rect')
        .attr('x', rightResStreamX - x(0.1) - 180 - i * 20)
        .attr('y', connectY - height / 2)
        .attr('width', 50)
        .attr('height', height)
        .attr('fill', globalColors.deepBlue)
        .attr('stroke', globalColors.deepBlue)
        .attr('stroke-width', 2)
        .attr('rx', 5);
      wholeScreen.append('text')
        .attr('x', rightResStreamX - x(0.1) - 180 - i * 20 + 25)
        .attr('y', connectY + 1)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('font-size', '16px')
        .attr('font-weight', 'bold')
        .attr('fill', globalColors.white)
        .text('Wo');
    } else {
      // Inactive Lorsa Heads Wo
      line(
        wholeScreen,
        getTop(lorsaHead),
        add(getTop(lorsaHead), { y: -15 }),
        {
          stroke: globalColors.deepBlue,
          strokeWidth: 2,
        }
      );
      wholeScreen.append('rect')
        .attr('x', getTop(lorsaHead).x - 15)
        .attr('y', getTop(lorsaHead).y - 21)
        .attr('width', 30)
        .attr('height', 6)
        .attr('fill', globalColors.deepBlue)
        .attr('stroke', globalColors.deepBlue)
        .attr('stroke-width', 2);
    }
  }

  // Adding Lorsa Heads
  const addingLorsaHead = wholeScreen.append('circle')
    .attr('cx', rightResStreamX - x(0.1))
    .attr('cy', y(0.3) + 7.5)
    .attr('r', 15)
    .attr('fill', globalColors.deepBlue);
  wholeScreen.append('text')
    .attr('x', rightResStreamX - x(0.1))
    .attr('y', y(0.3) + 7.5)
    .attr('text-anchor', 'middle')
    .attr('dominant-baseline', 'middle')
    .attr('font-size', '20px')
    .attr('font-weight', 'bold')
    .attr('fill', globalColors.white)
    .text('+');
  
  // Adding Lorsa Heads to Res Stream
  line(
    wholeScreen,
    getRight(addingLorsaHead),
    { x: rightResStreamX, y: getRight(addingLorsaHead).y - 40},
    {
      stroke: globalColors.deepBlue,
      strokeWidth: 5,
      middlePoints: [
        { x: rightResStreamX, y: getRight(addingLorsaHead).y},
      ],
      curveBeta: 30,
    }
  )

  for (let i = 0; i < neuronXs.length; i++) {
    const mhsaHead = wholeScreen.selectAll('.mhsa-heads').nodes()[i];
    // mhsa Wv
    line(
      wholeScreen,
      { x: leftResStreamX, y: y(0.98) },
      getBottom(mhsaHead),
      {
        stroke: globalColors.grey,
        strokeWidth: 5,
        arrowEnd: true,
        arrowSize: 10,
        middlePoints: [
          { x: leftResStreamX, y: y(0.85) },
          { x: getBottom(mhsaHead).x, y: y(0.85) },
        ],
        curveBeta: 30,
      }
    );

    // mhsa Wo
    line(
      wholeScreen,
      getTop(mhsaHead),
      { x: rightResStreamX, y: y(0.2) },
      {
        stroke: globalColors.grey,
        strokeWidth: 5,
        middlePoints: [
          { x: getTop(mhsaHead).x, y: y(0.4) },
          { x: rightResStreamX, y: y(0.4) },
        ],
        curveBeta: 30,
      }
    );
  }

  leftResStreamLine.raise();
  rightResStreamLine.raise();

  // Top annotation
  wholeScreen.append('text')
    .attr('x', x(0.06))
    .attr('y', y(0.04))
    .attr('text-anchor', 'start')
    .attr('font-size', 18)
    .attr('font-weight', 'bold')
    .text('Attention Replacement Layers');
  wholeScreen.append('text')
    .attr('x', x(0.06))
    .attr('y', y(0.10))
    .attr('text-anchor', 'start')
    .attr('font-size', 16)
    .attr('fill', '#666')
    .text('Replaces attention heads with more interpretable Lorsa heads. These heads have rank-1 OV circuits and are sparsely activating.');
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
