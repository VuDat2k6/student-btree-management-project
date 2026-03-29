import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { FaSitemap, FaTable } from "react-icons/fa";
import { studentApi } from "./api/studentApi";
import ControlPanel from "./components/ControlPanel";
import TreeVisualizer from "./components/TreeVisualizer";
import StudentTable from "./components/StudentTable";
import "./styles.css";

export default function App() {
  const [dbStatus, setDbStatus] = useState({
    mainTable: [],
    treeMaSV: null,
    treeHoTen: null,
    logs: [],
    stats: { totalStudents: 0 },
    message: "",
  });

  const [activeTab, setActiveTab] = useState("tree");

  async function loadData() {
    try {
      const data = await studentApi.getDatabaseStatus();
      setDbStatus(data);
    } catch (error) {
      console.error("Unable to load database status:", error);
      setDbStatus((prev) => ({
        ...prev,
        message: "Không thể tải dữ liệu từ server.",
      }));
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="app-container">
      <ToastContainer position="bottom-right" autoClose={2500} />

      <header className="app-header">
        Hệ thống Quản lý Sinh viên với B-Tree
      </header>

      <main className="main-wrapper">
        <aside className="left-column-panel">
          <ControlPanel refreshData={loadData} dbStatus={dbStatus} />
        </aside>

        <section className="right-column-tabs">
          <div className="card-custom h-100">
            <div className="pt-2 px-3 bg-white">
              <ul className="nav nav-tabs border-0">
                <li className="nav-item">
                  <button
                    className={`nav-link fw-bold border-0 d-flex align-items-center gap-2 ${activeTab === "tree" ? "active" : "text-muted"}`}
                    onClick={() => setActiveTab("tree")}
                  >
                    <FaSitemap /> Trực quan hóa cây
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link fw-bold border-0 d-flex align-items-center gap-2 ${activeTab === "table" ? "active" : "text-muted"}`}
                    onClick={() => setActiveTab("table")}
                  >
                    <FaTable /> Bảng dữ liệu
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex-grow-1 overflow-hidden d-flex flex-column bg-white border-top p-4">
              {activeTab === "tree" && (
                <TreeVisualizer
                  treeMaSV={dbStatus.treeMaSV}
                  treeHoTen={dbStatus.treeHoTen}
                />
              )}

              {activeTab === "table" && (
                <StudentTable students={dbStatus.mainTable || []} />
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}