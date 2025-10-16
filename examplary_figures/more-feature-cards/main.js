// D3.js implementation of Transformer Model Diagrams
// Replicates the Replacement Model and Attribution Graph from the image

// Set up the SVG container (absolute canvas)
const WIDTH = 1200;
const HEIGHT = 2000;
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

function drawBarPlot(
  plotArea,
  x,
  y,
  width,
  height,
  data,
  color = globalColors.blue
) {
  const group = plotArea
    .append("g")
    .attr("class", "bar-plot")
    .attr("transform", `translate(${x}, ${y})`);

  const plotAreaHeight = height;
  const plotAreaY = 0;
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

// Initialize the visualization
function init() {
  const featureCardHeight = 134;
  const featureCardWidth = 800;
  const barPlotWidth = 250;
  const barPlotHeight = 104;
  const barPlotY = 20;
  const barPlotX = 830;
  const itemHeight = 150;
  drawFeatureCard(
    wholeScreen,
    0,
    0,
    featureCardWidth,
    featureCardHeight,
    "imgs/feature-26654-activations.svg",
    "Personal Opinion",
    "26654"
  );
  drawBarPlot(
    wholeScreen,
    barPlotX,
    barPlotY,
    barPlotWidth,
    barPlotHeight,
    [
      0.05229247361421585, 0.05229467898607254, 0.0522889606654644,
      0.05205149948596954, 0.050076428800821304, 0.04450215771794319,
      0.049707770347595215, 0.05130937695503235, 0.05123763158917427,
      0.05305895581841469, 0.06228300929069519, 0.09336111694574356,
      0.11109937727451324, 0.12617744505405426, 0.13890527188777924,
      0.1615031361579895, 0.18021328747272491, 0.19341835379600525,
      0.21299625933170319, 0.22604960203170776, 0.2964836657047272,
      0.3518615961074829, 0.3773881793022156, 0.4008142948150635,
      0.41231733560562134, 0.40877583622932434, 0.40103960037231445,
      0.39134031534194946, 0.3757764399051666, 0.3668822944164276,
      0.3605116903781891, 0.3617975413799286,
    ],
    globalColors.blue
  );

  drawFeatureCard(
    wholeScreen,
    0,
    itemHeight,
    featureCardWidth,
    featureCardHeight,
    "imgs/feature-29335-activations.svg",
    "Emphasis Sentence",
    "29335"
  );
  drawBarPlot(
    wholeScreen,
    barPlotX,
    barPlotY + itemHeight,
    barPlotWidth,
    barPlotHeight,
    [
      0.033380139619112015, 0.03340902552008629, 0.033383239060640335,
      0.033292628824710846, 0.03234170004725456, 0.00413591368123889,
      0.03227658197283745, 0.03339733928442001, 0.03619153052568436,
      0.04395461454987526, 0.06261518597602844, 0.17260780930519104,
      0.3057708442211151, 0.3872769773006439, 0.42637899518013,
      0.4429348111152649, 0.4291365146636963, 0.3993464410305023,
      0.38574469089508057, 0.36301475763320923, 0.3465578556060791,
      0.2937333285808563, 0.2665542960166931, 0.2525670528411865,
      0.23472250998020172, 0.21161118149757385, 0.20661798119544983,
      0.19261057674884796, 0.18315045535564423, 0.17865130305290222,
      0.17595654726028442, 0.1736893206834793,
    ],
    globalColors.blue
  );

  drawFeatureCard(
    wholeScreen,
    0,
    itemHeight * 2,
    featureCardWidth,
    featureCardHeight,
    "imgs/feature-20887-activations.svg",
    "Say Register",
    "20887"
  );
  drawBarPlot(
    wholeScreen,
    barPlotX,
    barPlotY + itemHeight * 2,
    barPlotWidth,
    barPlotHeight,
    [
      0.033380139619112015, 0.03340902552008629, 0.033383239060640335,
      0.033292628824710846, 0.03234170004725456, 0.00413591368123889,
      0.03227658197283745, 0.03339733928442001, 0.03619153052568436,
      0.04395461454987526, 0.06261518597602844, 0.17260780930519104,
      0.3057708442211151, 0.3872769773006439, 0.42637899518013,
      0.4429348111152649, 0.4291365146636963, 0.3993464410305023,
      0.38574469089508057, 0.36301475763320923, 0.3465578556060791,
      0.2937333285808563, 0.2665542960166931, 0.2525670528411865,
      0.23472250998020172, 0.21161118149757385, 0.20661798119544983,
      0.19261057674884796, 0.18315045535564423, 0.17865130305290222,
      0.17595654726028442, 0.1736893206834793,
    ],
    globalColors.blue
  );

  drawFeatureCard(
    wholeScreen,
    0,
    itemHeight * 3,
    featureCardWidth,
    featureCardHeight,
    "imgs/feature-28830-activations.svg",
    "Cannot be",
    "28830"
  );
  drawBarPlot(
    wholeScreen,
    barPlotX,
    barPlotY + itemHeight * 3,
    barPlotWidth,
    barPlotHeight,
    [
      0.03175948187708855, 0.03169528767466545, 0.03176013380289078,
      0.03187016025185585, 0.030084148049354553, 0.0278095044195652,
      0.030555300414562225, 0.030082810670137405, 0.03374679014086723,
      0.10789958387613297, 0.35726919770240784, 0.6520550847053528,
      0.6140669584274292, 0.5910989046096802, 0.5522902011871338,
      0.5430119037628174, 0.5250967741012573, 0.4844021201133728,
      0.448297381401062, 0.46824824810028076, 0.430907279253006,
      0.3785240352153778, 0.34551095962524414, 0.34064674377441406,
      0.3138964772224426, 0.2876776158809662, 0.2681618332862854,
      0.2591109871864319, 0.2462337464094162, 0.24605825543403625,
      0.24603287875652313, 0.24446214735507965,
    ],
    globalColors.blue
  );

  drawFeatureCard(
    wholeScreen,
    0,
    itemHeight * 4,
    featureCardWidth,
    featureCardHeight,
    "imgs/feature-2907-activations.svg",
    "ID in URL",
    "2907"
  );
  drawBarPlot(
    wholeScreen,
    barPlotX,
    barPlotY + itemHeight * 4,
    barPlotWidth,
    barPlotHeight,
    [
      0.02448727935552597, 0.024473952129483223, 0.02447369694709778,
      0.024359559640288353, 0.023592589423060417, 0.022437207400798798,
      0.02369174361228943, 0.024965353310108185, 0.03041192702949047,
      0.03753849118947983, 0.09708750993013382, 0.2874687612056732,
      0.38424113392829895, 0.4341319799423218, 0.46400997042655945,
      0.4843963086605072, 0.49879032373428345, 0.4577709436416626,
      0.4833214282989502, 0.5089271068572998, 0.45614930987358093,
      0.4706885814666748, 0.4618113040924072, 0.4794023931026459,
      0.4805769622325897, 0.44790002703666687, 0.4279315173625946,
      0.4107341766357422, 0.413217693567276, 0.40550586581230164,
      0.40176939964294434, 0.4001637101173401,
    ],
    globalColors.blue
  );

  drawFeatureCard(
    wholeScreen,
    0,
    itemHeight * 5,
    featureCardWidth,
    featureCardHeight,
    "imgs/feature-12295-activations.svg",
    "Serial Numbers",
    "12295"
  );
  drawBarPlot(
    wholeScreen,
    barPlotX,
    barPlotY + itemHeight * 5,
    barPlotWidth,
    barPlotHeight,
    [
      0.08440610021352768, 0.0844285860657692, 0.08444482833147049,
      0.08268444240093231, 0.06919502466917038, 0.05255242809653282,
      0.07116857916116714, 0.09579551219940186, 0.09564974159002304,
      0.10892541706562042, 0.1516500562429428, 0.2134404182434082,
      0.24819189310073853, 0.27454662322998047, 0.29408836364746094,
      0.32587096095085144, 0.336870014667511, 0.3477953374385834,
      0.3698299527168274, 0.3948066532611847, 0.45180559158325195,
      0.447095662355423, 0.456206351518631, 0.45920488238334656,
      0.47650623321533203, 0.47424396872520447, 0.44785359501838684,
      0.4445686638355255, 0.4336358308792114, 0.42257046699523926,
      0.425918847322464, 0.4270007312297821,
    ],
    globalColors.blue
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
