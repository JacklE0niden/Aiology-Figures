// graph.js
console.log('=== graph.js loaded ===');

// === Feature ===
class Feature {
    /**
     * @param {string} id - Feature唯一标识
     * @param {number} weight - Feature权重
     */
    constructor(id, weight = 1.0) {
        this.id = id;
        this.weight = weight;
    }
}

// === Node ===
class Node {
    /**
     * @param {string} id - 唯一标识
     * @param {string} type - 节点类型: Embedding / Lorsa / Transcoder / Logit
     * @param {Array<Feature>} [features=[]] - Feature列表
     * @param {string} [clerp=''] - 节点解释字符串
     * @param {number} position - 节点在棋盘上的位置
     * @param {number} layer - 节点在模型上的层级
     * @param {number} [display_layer] - 自定义显示层（可选）
     */
    constructor(id, type, features = [], clerp = '', position, layer, display_layer = null) {
        this.id = id;
        this.type = type;
        this.features = features; // 现在是Feature对象列表
        this.clerp = clerp;
        this.position = position;
        this.layer = layer;
        this.display_layer = display_layer;
    }

    getCircleCount() {
        return this.features.length;
    }

    // 为了向后兼容，保留childrenIds属性（从features中提取id）
    get childrenIds() {
        return this.features.map(feature => feature.id);
    }

    // 添加feature
    addFeature(feature) {
        if (feature instanceof Feature) {
            this.features.push(feature);
        } else {
            console.error('Parameter must be a Feature instance');
        }
    }

    // 根据id获取feature
    getFeatureById(id) {
        return this.features.find(feature => feature.id === id);
    }

    // 获取总权重
    getTotalWeight() {
        return this.features.reduce((sum, feature) => sum + feature.weight, 0);
    }
}

// === Edge ===
class Edge{
    /**
     * @param {string} sourceId - 源节点id
     * @param {string} targetId - 目标节点id
     * @param {number} weight - 权重
     * @param {boolean} isVirtual - 是否为虚拟边（默认为false）
     */
    constructor(sourceId, targetId, weight, isVirtual = false){
        this.sourceId = sourceId;
        this.targetId = targetId;
        this.weight = weight;
        this.isVirtual = isVirtual;
    }
}

// === Graph ===
class Graph {
    constructor(){
        this.nodes = [];
        this.edges = [];
        this.nodeMap = new Map(); // id -> Node 快速查找
    }

    addNode(node){
        if (!(node instanceof Node)){
            console.error('paremeter of addNode must be a Node instance');
            return;
        }
        this.nodes.push(node);
        this.nodeMap.set(node.id, node);

    }

    addEdge(edge){
        if (!(edge instanceof Edge)){
            console.error('paremeter of addEdge must be a Edge instance');
            return;
        }
        if (!this.nodeMap.has(edge.sourceId) || !this.nodeMap.has(edge.targetId)){
            console.error(`source (${edge.sourceId}) or target (${edge.targetId}) node not found`);
            return;
        }
        this.edges.push(edge);
    }

    getNodeById(id){
        return this.nodeMap.get(id);
    }

    getChildren(nodeId) {
        const node = this.getNodeById(nodeId);
        if (!node){
            console.error(`node (${nodeId}) not found`);
            return [];
        }
        return node.childrenIds.map(cid => this.getNodeById(cid).filter(n>=n));
    }

    getIncomingEdges(nodeId) {
        return this.edges.filter(e => e.targetId === nodeId);
    }

    getOutgoingEdges(nodeId) {
        return this.edges.filter(e => e.sourceId === nodeId);
    }

    getNodeTypeCounts() {
        const counts = {};
        for (const node of this.nodes) {
            counts[node.type] = (counts[node.type] || 0) + 1;
        }
        return counts;
    }
}

// initialize graph
const graph = new Graph();

// Control switch for custom display layer
const USE_CUSTOM_DISPLAY_LAYER = true;  // Set to true to use custom display_layer, false to use auto-sorted layers

const embeddingNodes = [
    { id: 'E@4', type: 'embedding', position: 4, layer: 0 },
    { id: 'E@35', type: 'embedding', position: 35, layer: 0 },
    { id: 'E@41', type: 'embedding', position: 41, layer: 0 },
    { id: 'E@56', type: 'embedding', position: 56, layer: 0 },
    { id: 'E@60', type: 'embedding', position: 60, layer: 0 },
    { id: 'E@62', type: 'embedding', position: 62, layer: 0 },
]

embeddingNodes.forEach(n => {
    graph.addNode(new Node(n.id, n.type, [], '', n.position, n.layer));
});

const node_A2_4 = new Node(
    'A2#0@4',
    'lorsa',
    [
        new Feature('4_8938_4', 1.0)
    ],
    'R can threaten O\'s K',
    4,    // position
    5,     // layer
    2      // custom display_layer
);

const node_A4_35 = new Node(
    'A4#0@35',
    'lorsa',
    [
        new Feature('8_9732_35', 1.0),
        new Feature('8_9756_35', 1.0),
    ],
    'Attending to O\'s K',
    35,    // position
    9,     // layer
    3      // custom display_layer
);

const node_A4_62 = new Node(
    'A4#0@62',
    'lorsa',
    [
        new Feature('8_7117_62', 1.0),
    ],
    'O\'s K, attending to my Q',
    62,    // position
    9,     // layer
    3      // custom display_layer
);

const node_A5_4= new Node(
    'A5#0@4',
    'lorsa',
    [
        new Feature('10_7183_4', 1.0)
    ],
    'R can cooperate with Q to attack O\'s K',
    4,    // position
    11,     // layer
    4      // custom display_layer
);

const node_A10_56_0= new Node(
    'A10#0@56',
    'lorsa',
    [
        new Feature('20_4219_56', 1.0)
    ],
    'O\'s R protected by O\'s N',
    56,    // position
    21,     // layer
    5      // custom display_layer
);

const node_A10_56_1= new Node(
    'A10#1@56',
    'lorsa',
    [
        new Feature('20_760_56', 1.0)
    ],
    'O\'s R attacked by my Q',
    56,    // position
    21,     // layer
    5      // custom display_layer
);

const node_A10_60= new Node(
    'A10#0@60',
    'lorsa',
    [
        new Feature('20_9282_60', 1.0)
    ],
    'R\'s destination to attack',
    60,    // position
    21,     // layer
    5      // custom display_layer
);

const node_A12_56= new Node(
    'A12#0@56',
    'lorsa',
    [
        new Feature('24_1210_56', 1.0),
        new Feature('24_1308_56', 1.0),
    ],
    'SACRIFICE: attack by Q',
    56,    // position
    23,     // layer
    6      // custom display_layer
);

const node_A13_56= new Node(
    'A13#0@56',
    'lorsa',
    [
        new Feature('26_722_56', 1.0),
    ],
    'Q\'s attacking destination',
    56,    // position
    25,     // layer
    7      // custom display_layer
);

const node_A14_56= new Node(
    'A14#0@56',
    'lorsa',
    [
        new Feature('28_10797_56', 1.0),
    ],
    'CHECK: at here',
    56,    // position
    27,     // layer
    8      // custom display_layer
);

const node_L_56 = new Node(
    'L#0@56',
    'logit',
    [],
    "Output: 'd5a8'",
    56,   // position
    30,   // layer（高于现有最高层）
    9     // custom display_layer
);

// Add the above defined nodes to the graph
graph.addNode(node_A2_4);
graph.addNode(node_A4_35);
graph.addNode(node_A4_62);
graph.addNode(node_A5_4);
graph.addNode(node_A10_56_0);
graph.addNode(node_A10_56_1);
graph.addNode(node_A10_60);
graph.addNode(node_A12_56);
graph.addNode(node_A13_56);
graph.addNode(node_A14_56);
graph.addNode(node_L_56);
const edges = [
    { source: 'E@4', target: 'A2#0@4', weight: 1.0 },
    { source: 'E@35', target: 'A4#0@35', weight: 1.0 },
    { source: 'E@35', target: 'A10#1@56', weight: 1.0 },
    { source: 'E@41', target: 'A10#0@56', weight: 1.0 },
    { source: 'E@56', target: 'A10#0@56', weight: 1.0 },
    { source: 'E@56', target: 'A10#1@56', weight: 1.0 },
    { source: 'E@62', target: 'A4#0@62', weight: 1.0 },

    { source: 'A4#0@35', target: 'A5#0@4', weight: 1.0 },
    { source: 'A2#0@4', target: 'A5#0@4', weight: 1.0 },
    { source: 'A4#0@62', target: 'A10#0@60', weight: 1.0 },
    { source: 'A5#0@4', target: 'A10#0@60', weight: 1.0 },
    { source: 'A10#0@60', target: 'A12#0@56', weight: 1.0 },
    { source: 'A12#0@56', target: 'A14#0@56', weight: 1.0 },
    { source: 'A10#0@56', target: 'A13#0@56', weight: 1.0 },
    { source: 'A10#1@56', target: 'A13#0@56', weight: 1.0 },
    { source: 'A13#0@56', target: 'A14#0@56', weight: 1.0 },

    // 指向 Logit 输出节点
    { source: 'A14#0@56', target: 'L#0@56', weight: 1.0 },

];

// 虚拟边 - 表示位置对应关系
const virtualEdges = [
    { source: 'E@60', target: 'A10#0@60', weight: 1.0, isVirtual: true },
];

// 修改边的创建方式，传入 source, target 和 weight
edges.forEach(e => {
    graph.addEdge(new Edge(e.source, e.target, e.weight));
});

// 添加虚拟边
virtualEdges.forEach(e => {
    graph.addEdge(new Edge(e.source, e.target, e.weight, e.isVirtual));
});

// 使用示例：创建带有不同权重feature的节点
console.log('=== Feature Usage Examples ===');

// 示例1：获取节点的feature信息
const a2_4_node = graph.getNodeById('A2#0@4');
if (a2_4_node) {
    console.log(`Node ${a2_4_node.id} has ${a2_4_node.features.length} features:`);
    a2_4_node.features.forEach(feature => {
        console.log(`  - ${feature.id}: weight=${feature.weight}`);
    });

    // 示例2：计算总权重
    console.log(`Total weight for ${a2_4_node.id}: ${a2_4_node.getTotalWeight()}`);

    // 示例3：查找特定feature
    const feature = a2_4_node.getFeatureById('4_8938_4');
    if (feature) {
        console.log(`Found feature: ${feature.id} with weight ${feature.weight}`);
    }

    // 示例4：向后兼容性测试
    console.log(`childrenIds (backward compatibility): ${a2_4_node.childrenIds.join(', ')}`);
} else {
    console.log('Node A2#0@4 not found');
}

console.log('========================');