import { useEffect, useRef, useState } from "react";
import { DataSet, Network } from "vis-network/standalone";

export default function TreeVisualizer({ treeMaSV, treeHoTen }) {
  const containerRef = useRef(null);
  const networkRef = useRef(null);
  const [viewType, setViewType] = useState("tree_masv");

  useEffect(() => {
    const treeData = viewType === "tree_masv" ? treeMaSV : treeHoTen;
    if (!treeData || !containerRef.current) return;

    const nodesArray = [];
    const edgesArray = [];

    const buildGraph = (node, parentId = null) => {
      if (!node) return;

      const label =
        node.keys && node.keys.length > 0
          ? node.keys.map((k) => `${k.key}${k.count > 1 ? ` (${k.count})` : ""}`).join(" | ")
          : "[Rỗng]";

      nodesArray.push({
        id: node.id,
        label,
        shape: "box",
        color: {
          background: node.isLeaf ? "#dbeafe" : "#fef3c7",
          border: "#64748b",
        },
        font: { face: "monospace", size: 16 },
        margin: 12,
      });

      if (parentId) {
        edgesArray.push({ from: parentId, to: node.id });
      }

      if (node.children?.length) {
        node.children.forEach((child) => buildGraph(child, node.id));
      }
    };

    buildGraph(treeData);

    const data = {
      nodes: new DataSet(nodesArray),
      edges: new DataSet(edgesArray),
    };

    const options = {
      layout: {
        hierarchical: {
          direction: "UD",
          sortMethod: "directed",
          nodeSpacing: 180,
          levelSeparation: 90,
        },
      },
      edges: {
        smooth: {
          type: "cubicBezier",
          forceDirection: "vertical",
          roundness: 0.35,
        },
        color: "#94a3b8",
        arrows: "to",
      },
      physics: false,
      interaction: {
        dragNodes: false,
        zoomView: true,
        dragView: true,
      },
    };

    if (networkRef.current) networkRef.current.destroy();
    networkRef.current = new Network(containerRef.current, data, options);

    return () => {
      if (networkRef.current) networkRef.current.destroy();
    };
  }, [treeMaSV, treeHoTen, viewType]);

  return (
    <div className="h-100 d-flex flex-column">
      <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
        <h5 className="text-primary mb-0">Trực quan hóa B-Tree</h5>
        <select
          className="form-select w-auto"
          value={viewType}
          onChange={(e) => setViewType(e.target.value)}
        >
          <option value="tree_masv">Cây chỉ mục theo Mã SV</option>
          <option value="tree_hoten">Cây chỉ mục theo Họ tên</option>
        </select>
      </div>

      <div
        ref={containerRef}
        style={{
          height: "500px",
          border: "1px solid #dee2e6",
          borderRadius: "12px",
          backgroundColor: "#f8fafc",
        }}
      />

      <div className="mt-2 text-muted small text-center">
        Nút vàng: node nội bộ | Nút xanh: node lá
      </div>
    </div>
  );
}