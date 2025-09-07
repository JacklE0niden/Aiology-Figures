// Lightweight relative positioning for SVG using <g> containers
// Usage:
//   const rel = RelSVG.container(svg, { x: 100, y: 50, width: 300, height: 200 });
//   rel.append('circle').at({ left: 0.5, top: 0.5 }).attrs({ r: 20 });
//   rel.append('rect').at({ left: 0.1, top: 0.1, width: 0.3, height: 0.2 });
// All relative values are [0,1] and map to the container's width/height. Absolute px supported via x, y, width, height.

/* global d3 */

const RelSVG = (() => {
  function _clamp01(v) { return Math.max(0, Math.min(1, v)); }

  function _resolve(val, size) {
    if (val == null) return 0;
    if (typeof val === 'string' && val.endsWith('%')) {
      const p = parseFloat(val);
      return (isNaN(p) ? 0 : _clamp01(p / 100)) * size;
    }
    if (val <= 1 && val >= 0) return _clamp01(val) * size; // relative [0,1]
    return +val || 0; // pixels
  }

  function container(root, { x = 0, y = 0, width = 100, height = 100 } = {}) {
    const group = root.append('g').attr('transform', `translate(${x},${y})`);

    function pxX(v) { return _resolve(v, width); }
    function pxY(v) { return _resolve(v, height); }

    function _position(selection, opt = {}) {
      const { left, top, x: ox, y: oy, width: w, height: h, cx, cy } = opt;
      const tx = (ox != null ? ox : (left != null ? pxX(left) : 0));
      const ty = (oy != null ? oy : (top != null ? pxY(top) : 0));
      selection.attr('transform', `translate(${tx},${ty})`);
      if (w != null) selection.attr('width', typeof w === 'number' && w <= 1 ? pxX(w) : w);
      if (h != null) selection.attr('height', typeof h === 'number' && h <= 1 ? pxY(h) : h);
      if (cx != null) selection.attr('cx', typeof cx === 'number' && cx <= 1 ? pxX(cx) : cx);
      if (cy != null) selection.attr('cy', typeof cy === 'number' && cy <= 1 ? pxY(cy) : cy);
      return selection;
    }

    function append(tag) {
      const node = group.append(tag);
      const elementInfo = {
        node,
        width: 0,
        height: 0,
        x: 0,
        y: 0
      };
      return Object.assign(node, {
        at: (opt) => {
          _position(node, opt);
          // Update stored position
          elementInfo.x = opt.x != null ? opt.x : (opt.left != null ? pxX(opt.left) : 0);
          elementInfo.y = opt.y != null ? opt.y : (opt.top != null ? pxY(opt.top) : 0);
          elementInfo.width = opt.width != null ? opt.width : (opt.width != null ? pxX(opt.width) : 0);
          elementInfo.height = opt.height != null ? opt.height : (opt.height != null ? pxY(opt.height) : 0);
          return node;
        },
        attrs: (obj = {}) => { for (const k in obj) node.attr(k, obj[k]); return node; },
        setText: (value) => { node.text(value); return node; },
        // Helper methods
        getWidth: () => elementInfo.width,
        getHeight: () => elementInfo.height,
        getX: () => elementInfo.x,
        getY: () => elementInfo.y,
        getTop: () => { return { x: elementInfo.x + 0.5 * elementInfo.width, y: elementInfo.y }; },
        getBottom: () => { return { x: elementInfo.x + 0.5 * elementInfo.width, y: elementInfo.y + elementInfo.height }; },
        getLeft: () => { return { x: elementInfo.x, y: elementInfo.y + 0.5 * elementInfo.height }; },
        getRight: () => { return { x: elementInfo.x + elementInfo.width, y: elementInfo.y + 0.5 * elementInfo.height }; },
        getCenter: () => { return { x: elementInfo.x + 0.5 * elementInfo.width, y: elementInfo.y + 0.5 * elementInfo.height }; },
        getTopLeft: () => { return { x: elementInfo.x, y: elementInfo.y }; },
        getTopRight: () => { return { x: elementInfo.x + elementInfo.width, y: elementInfo.y }; },
        getBottomLeft: () => { return { x: elementInfo.x, y: elementInfo.y + elementInfo.height }; },
        getBottomRight: () => { return { x: elementInfo.x + elementInfo.width, y: elementInfo.y + elementInfo.height }; }
      });
    }

    function within(cb) { cb({ append, at: _position, width, height, group }); return api; }

    const api = { append, at: _position, within, group, width, height };
    return api;
  }

  function _ensureArrowMarker(svgNode, id = 'relsvg-arrow-end', options = {}) {
    if (!svgNode) return id;
    const svg = d3.select(svgNode);
    let defs = svg.select('defs');
    if (defs.empty()) defs = svg.append('defs');
    let marker = defs.select(`#${id}`);
    if (marker.empty()) {
      marker = defs.append('marker')
        .attr('id', id)
        .attr('viewBox', '0 0 10 10')
        // Slightly pull the line endpoint into the marker so the stroke doesn't peek out
        .attr('refX', 10 - options.markerHeight || 6)
        .attr('refY', 5)
        .attr('markerWidth', options.markerWidth || 6)
        .attr('markerHeight', options.markerHeight || 6)
        .attr('orient', 'auto');
      if (options.markerUnits) marker.attr('markerUnits', options.markerUnits);
      marker.append('path')
        .attr('d', 'M 0 0 L 10 5 L 0 10 z')
        .attr('fill', 'context-stroke');
    }
    return id;
  }

  function line(rel, a, b, attrs = {}) {
    const x1 = a.x != null ? a.x : (a.left != null ? a.left * rel.width : 0);
    const y1 = a.y != null ? a.y : (a.top != null ? a.top * rel.height : 0);
    let x2 = b.x != null ? b.x : (b.left != null ? b.left * rel.width : 0);
    let y2 = b.y != null ? b.y : (b.top != null ? b.top * rel.height : 0);
    const { arrowEnd, arrow, arrowId, arrowSize, arrowScale } = attrs || {};
    let computedSize = 0;
    if (arrowEnd || arrow === true || arrow === 'end') {
      const baseSize = 6;
      computedSize = arrowSize != null ? +arrowSize : (arrowScale != null ? baseSize * +arrowScale : baseSize);
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 0;
      if (len > 0) {
        const shorten = computedSize; // approximate to marker visual length
        x2 = x2 - (dx / len) * shorten;
        y2 = y2 - (dy / len) * shorten;
      }
    }
    const l = rel.group.append('line').attr('x1', x1).attr('y1', y1).attr('x2', x2).attr('y2', y2);
    if (arrowEnd || arrow === true || arrow === 'end') {
      const svgNode = rel.group.node() && rel.group.node().ownerSVGElement;
      const autoId = arrowId || `relsvg-arrow-end-${Math.round(computedSize || 6)}`;
      const id = _ensureArrowMarker(svgNode, autoId, { markerWidth: computedSize || 6, markerHeight: computedSize || 6 });
      l.attr('marker-end', `url(#${id})`)
        // Avoid rounded caps extending past end into arrowhead
        .attr('stroke-linecap', 'butt');
    }
    for (const k in attrs) if (k !== 'arrowEnd' && k !== 'arrow' && k !== 'arrowId' && k !== 'arrowSize' && k !== 'arrowScale') l.attr(k, attrs[k]);
    return l;
  }

  // Draw a spline (basis or bundle) between a start point, optional control points, and an end point.
  // Usage:
  //   RelSVG.spline(rel, start, end, controls, { curve: 'basis'|'bundle', beta: 0.85, stroke: '#000', 'stroke-width': 2, arrowEnd: true })
  // Points can specify absolute x/y or relative left/top in [0,1].
  function spline(rel, start, end, controls = [], attrs = {}) {
    if (!rel || !rel.group) return null;
    const toPxPoint = (p) => {
      const x = p && p.x != null ? p.x : (p && p.left != null ? p.left * rel.width : 0);
      const y = p && p.y != null ? p.y : (p && p.top != null ? p.top * rel.height : 0);
      return [x, y];
    };

    const points = [start, ...(controls || []), end].map(toPxPoint);

    const curveKind = (attrs && attrs.curve) || 'basis';
    let curve = d3.curveBasis;
    if (curveKind === 'bundle') {
      const beta = attrs && attrs.beta != null ? +attrs.beta : 0.85;
      curve = d3.curveBundle.beta(beta);
    }

    const { arrowEnd, arrow, arrowId, arrowSize, arrowScale } = attrs || {};
    let computedSize = 0;
    if (arrowEnd || arrow === true || arrow === 'end') {
      const baseSize = 6;
      computedSize = arrowSize != null ? +arrowSize : (arrowScale != null ? baseSize * +arrowScale : baseSize);
      const dx = points[points.length - 1][0] - points[points.length - 2][0];
      const dy = points[points.length - 1][1] - points[points.length - 2][1];
      const len = Math.hypot(dx, dy) || 0;
      if (len > 0) {
        const shorten = computedSize; // approximate to marker visual length
        points[points.length - 1] = [points[points.length - 1][0] - (dx / len) * shorten, points[points.length - 1][1] - (dy / len) * shorten];
      }
    }

    const generator = d3.line()
      .curve(curve)
      .x((d) => d[0])
      .y((d) => d[1]);

    const path = rel.group.append('path').attr('d', generator(points));

    if (arrowEnd || arrow === true || arrow === 'end') {
      const svgNode = rel.group.node() && rel.group.node().ownerSVGElement;
      const autoId = arrowId || `relsvg-arrow-end-${Math.round(computedSize || 6)}`;
      const id = _ensureArrowMarker(svgNode, autoId, { markerWidth: computedSize || 6, markerHeight: computedSize || 6 });
      path.attr('marker-end', `url(#${id})`);
    }

    // Apply remaining attributes (excluding our control attributes)
    const exclude = new Set(['arrowEnd', 'arrow', 'arrowId', 'arrowSize', 'arrowScale', 'curve', 'beta']);
    for (const k in attrs) if (!exclude.has(k)) path.attr(k, attrs[k]);
    return path;
  }

  // Wrap a <text> selection into multiple <tspan> lines given a max width in pixels.
  // Usage:
  //   const t = rel.append('text').at({ left: 0.05, top: 0.1 }).attrs({ 'font-size': 12 }).setText('long text...');
  //   RelSVG.wrapText(t, rel.width * 0.9, 14);
  function wrapText(textSelection, maxWidthPx, lineHeightPx = 14) {
    if (!textSelection || !textSelection.node) return textSelection;
    const node = textSelection.node();
    // Read x/y baselines if explicitly set; default to 0.
    const xAttr = node.getAttribute('x');
    const baseX = xAttr != null ? +xAttr : 0;
    const yAttr = node.getAttribute('y');
    const baseY = yAttr != null ? +yAttr : 0;

    const text = d3.select(node);
    const words = (text.text() || '').split(/\s+/).filter(Boolean);

    // Clear existing text and start first line
    text.text(null);
    let line = [];
    let lineNumber = 0;
    let tspan = text.append('tspan').attr('x', baseX).attr('y', baseY).attr('dy', 0);

    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      line.push(word);
      tspan.text(line.join(' '));
      if (tspan.node().getComputedTextLength() > maxWidthPx && line.length > 1) {
        line.pop();
        tspan.text(line.join(' '));
        line = [word];
        lineNumber += 1;
        tspan = text.append('tspan')
          .attr('x', baseX)
          .attr('y', baseY)
          .attr('dy', lineHeightPx * lineNumber)
          .text(word);
      }
    }
    return textSelection;
  }

  return { container, line, spline, wrapText };
})();

if (typeof window !== 'undefined') window.RelSVG = RelSVG;
