// ================= TREE =================
class TreeNode {
  constructor(label, value) {
    this.label = label;
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

const A = new TreeNode("A", 2);
const B = new TreeNode("B", 5);
const C = new TreeNode("C", 2);
const D = new TreeNode("D", 4);
const E = new TreeNode("E", 7);

A.left = B;
A.right = C;
B.left = D;
B.right = E;

function preorder(node, res = []) {
  if (!node) return res;
  res.push(node.value);
  preorder(node.left, res);
  preorder(node.right, res);
  return res;
}

function inorder(node, res = []) {
  if (!node) return res;
  inorder(node.left, res);
  res.push(node.value);
  inorder(node.right, res);
  return res;
}

function postorder(node, res = []) {
  if (!node) return res;
  postorder(node.left, res);
  postorder(node.right, res);
  res.push(node.value);
  return res;
}

document.getElementById("pre").innerText = preorder(A).join(" → ");
document.getElementById("in").innerText = inorder(A).join(" → ");
document.getElementById("post").innerText = postorder(A).join(" → ");
