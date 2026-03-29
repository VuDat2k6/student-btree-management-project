// backend/models/BTree.js
let nodeCounter = 0;

export class BTreeNode {
  constructor(leaf = true) {
    this.id = `node_${++nodeCounter}`;
    this.leaf = leaf;
    this.keys = []; // { key, values: [studentId] }
    this.children = [];
  }
}

export class BTree {
  constructor() {
    this.root = new BTreeNode(true);
    this.maxKeys = 2; // bậc 3
    this.minKeys = 1;
  }

  search(key, node = this.root) {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i].key) i++;

    if (i < node.keys.length && key === node.keys[i].key) {
      return node.keys[i].values;
    }

    if (node.leaf) return [];
    return this.search(key, node.children[i]);
  }

  insert(key, studentId) {
    const result = this._insertRecursive(this.root, key, studentId);

    if (result && result.split) {
      const newRoot = new BTreeNode(false);
      newRoot.keys = [result.middleKey];
      newRoot.children = [result.leftNode, result.rightNode];
      this.root = newRoot;
    }
  }

  _insertRecursive(node, key, studentId) {
    let i = 0;
    while (i < node.keys.length && key > node.keys[i].key) i++;

    if (i < node.keys.length && key === node.keys[i].key) {
      if (!node.keys[i].values.includes(studentId)) {
        node.keys[i].values.push(studentId);
      }
      return null;
    }

    if (node.leaf) {
      node.keys.splice(i, 0, { key, values: [studentId] });
      if (node.keys.length > this.maxKeys) {
        return this._splitNode(node);
      }
      return null;
    }

    const result = this._insertRecursive(node.children[i], key, studentId);

    if (!result || !result.split) return null;

    node.keys.splice(i, 0, result.middleKey);
    node.children.splice(i, 1, result.leftNode, result.rightNode);

    if (node.keys.length > this.maxKeys) {
      return this._splitNode(node);
    }

    return null;
  }

  _splitNode(node) {
    const mid = Math.floor(node.keys.length / 2);
    const middleKey = node.keys[mid];

    const leftNode = new BTreeNode(node.leaf);
    const rightNode = new BTreeNode(node.leaf);

    leftNode.keys = node.keys.slice(0, mid);
    rightNode.keys = node.keys.slice(mid + 1);

    if (!node.leaf) {
      leftNode.children = node.children.slice(0, mid + 1);
      rightNode.children = node.children.slice(mid + 1);
    }

    return {
      split: true,
      middleKey,
      leftNode,
      rightNode,
    };
  }

  _cloneEntry(entry) {
    return {
      key: entry.key,
      values: [...entry.values],
    };
  }

  toEntries() {
    const result = [];

    const traverse = (node) => {
      for (let i = 0; i < node.keys.length; i++) {
        if (!node.leaf) traverse(node.children[i]);
        result.push(this._cloneEntry(node.keys[i]));
      }
      if (!node.leaf && node.children.length > node.keys.length) {
        traverse(node.children[node.keys.length]);
      }
    };

    traverse(this.root);
    return result;
  }

  rebuildFromEntries(entries) {
    this.root = new BTreeNode(true);
    for (const entry of entries) {
      for (const value of entry.values) {
        this.insert(entry.key, value);
      }
    }
  }

  remove(key, studentId) {
    const entries = this.toEntries();
    const filtered = [];

    for (const entry of entries) {
      if (entry.key === key) {
        const remain = entry.values.filter((v) => v !== studentId);
        if (remain.length > 0) {
          filtered.push({ key: entry.key, values: remain });
        }
      } else {
        filtered.push(entry);
      }
    }

    this.rebuildFromEntries(filtered);
  }

  toTreeObject(node = this.root) {
    if (!node) return null;

    return {
      id: node.id,
      keys: node.keys.map((entry) => ({
        key: entry.key,
        values: [...entry.values],
        count: entry.values.length,
      })),
      isLeaf: node.leaf,
      children: node.children.map((child) => this.toTreeObject(child)),
    };
  }
}