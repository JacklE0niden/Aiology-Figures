# Transformer Model Diagrams Visualization

This project contains a D3.js implementation of two key transformer model interpretation diagrams:

## Files

- `attribution-graph.js` - The main D3.js visualization code
- `index.html` - HTML file to display the visualization
- `README.md` - This documentation file

## Features

### Left Side: Replacement Model
- Shows how transformer model neurons can be replaced with more interpretable features
- Displays a three-layer structure with residual connections
- Illustrates cross-layer feature propagation
- Uses orange connections to show feature flow

### Right Side: Attribution Graph
- Visualizes the influence of features on one another across layers
- Shows how input tokens contribute to intermediate features
- Highlights specific attribution paths with dark brown lines
- Demonstrates the flow from embeddings through layers to output

## How to Run

1. Open `index.html` in a web browser
2. The visualization will automatically load and display both diagrams
3. D3.js is loaded from CDN, so an internet connection is required

## Technical Details

- Built with D3.js v7
- SVG-based visualization
- Responsive design with proper spacing
- Color-coded elements for clarity
- Modular code structure with helper functions

## Customization

The visualization can be easily customized by modifying:
- Colors in the `colors` object
- Dimensions in the `width` and `height` variables
- Layer positions and spacing
- Connection patterns and paths

## Browser Compatibility

Works in all modern browsers that support:
- ES6+ JavaScript
- SVG elements
- CSS Grid/Flexbox
