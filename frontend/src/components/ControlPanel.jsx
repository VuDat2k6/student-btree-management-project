import { useState } from "react";
import { toast } from "react-toastify";
import { FaPlus, FaSearch, FaTrash, FaListUl } from "react-icons/fa";
import { studentApi } from "../api/studentApi";

const initialForm = {
  id: "",
  fullName: "",
  gender: "Nam",
  className: "",
  birthYear: "",
};

export default function ControlPanel({ refreshData, dbStatus }) {
  const [form, setForm] = useState(initialForm);
  const [searchType, setSearchType] = useState("id");
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  async function handleAdd(e) {
    e.preventDefault();

    if (!form.id.trim()) {
      toast.error("Mã sinh viên không được để trống");
      return;
    }
    if (!form.fullName.trim()) {
      toast.error("Họ và tên không được để trống");
      return;
    }
    if (!form.className.trim()) {
      toast.error("Lớp không được để trống");
      return;
    }
    if (!form.birthYear.trim()) {
      toast.error("Năm sinh không được để trống");
      return;
    }
    const year = parseInt(form.birthYear, 10);
    if (isNaN(year) || year < 1900 || year > 2025) {
      toast.error("Năm sinh phải từ 1900 đến 2025");
      return;
    }

    try {
      await studentApi.addStudent(form);
      toast.success("Thêm sinh viên thành công");
      setForm(initialForm);
      refreshData();
    } catch (err) {
      toast.error(err.error || "Không thể thêm sinh viên");
    }
  }

  async function handleSearch() {
    if (!searchQuery.trim()) {
      toast.warn("Vui lòng nhập từ khóa tìm kiếm");
      return;
    }
    try {
      const data = await studentApi.searchStudent(searchType, searchQuery);
      setSearchResults(data.results || []);
      if ((data.results || []).length === 0) {
        toast.info("Không tìm thấy kết quả");
      }
    } catch (err) {
      toast.error(err.error || "Lỗi tìm kiếm");
    }
  }

  async function handleDelete() {
    if (!deleteId.trim()) {
      toast.warn("Vui lòng nhập mã sinh viên cần xóa");
      return;
    }
    try {
      await studentApi.deleteStudent(deleteId);
      toast.success("Xóa sinh viên thành công");
      setDeleteId("");
      refreshData();
    } catch (err) {
      toast.error(err.error || "Không thể xóa sinh viên");
    }
  }

  return (
    <div className="card-custom h-100">
      <div className="card-header-custom">
        <h5 className="fw-bold mb-1">Control Panel</h5>
        <p className="text-muted mb-0 small">
          Quản lý dữ liệu và thao tác với chỉ mục B-Tree
        </p>
      </div>

      <div className="p-3 overflow-auto">
        <div className="mb-4">
          <p className="panel-mini-title"><FaPlus /> Thêm sinh viên</p>

          <form onSubmit={handleAdd} className="d-grid gap-2">
            <input
              className="form-control"
              placeholder="Mã sinh viên"
              value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value })}
            />
            <input
              className="form-control"
              placeholder="Họ và tên"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            />
            <select
              className="form-select"
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
            >
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
              <option value="Khác">Khác</option>
            </select>
            <input
              className="form-control"
              placeholder="Lớp"
              value={form.className}
              onChange={(e) => setForm({ ...form, className: e.target.value })}
            />
            <input
              className="form-control"
              placeholder="Năm sinh"
              value={form.birthYear}
              onChange={(e) => setForm({ ...form, birthYear: e.target.value })}
            />
            <button type="submit" className="btn btn-primary">
              Thêm mới
            </button>
          </form>
        </div>

        <div className="mb-4">
          <p className="panel-mini-title"><FaSearch /> Tìm kiếm</p>
          <div className="d-grid gap-2">
            <select
              className="form-select"
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="id">Theo mã SV</option>
              <option value="name">Theo họ tên</option>
            </select>
            <input
              className="form-control"
              placeholder="Nhập từ khóa"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="button" className="btn btn-outline-primary" onClick={handleSearch}>
              Tìm kiếm
            </button>
          </div>

          <div className="search-result-box mt-3">
            {searchResults.length === 0 ? (
              <div className="text-muted small">Chưa có kết quả tìm kiếm.</div>
            ) : (
              searchResults.map((s) => (
                <div key={s.id} className="result-item">
                  <strong>{s.id} - {s.fullName}</strong>
                  <div>{s.gender} | {s.className} | {s.birthYear}</div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mb-4">
          <p className="panel-mini-title"><FaTrash /> Xóa sinh viên</p>
          <div className="d-grid gap-2">
            <input
              className="form-control"
              placeholder="Nhập mã SV cần xóa"
              value={deleteId}
              onChange={(e) => setDeleteId(e.target.value)}
            />
            <button type="button" className="btn btn-danger" onClick={handleDelete}>
              Xóa
            </button>
          </div>
        </div>

        <div>
          <p className="panel-mini-title"><FaListUl /> Nhật ký / thống kê</p>
          <div className="small mb-2">
            Tổng sinh viên: <strong>{dbStatus?.stats?.totalStudents ?? 0}</strong>
          </div>
          <div className="log-box">
            {(dbStatus?.logs || []).map((log, idx) => (
              <div key={idx} className="log-item">{log}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}