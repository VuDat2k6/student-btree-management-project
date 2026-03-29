export default function StudentTable({ students = [] }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>Mã SV</th>
            <th>Họ tên</th>
            <th>Giới tính</th>
            <th>Lớp</th>
            <th>Năm sinh</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center text-muted py-4">
                Chưa có sinh viên nào.
              </td>
            </tr>
          ) : (
            students.map((s) => (
              <tr key={s.id}>
                <td className="fw-bold text-primary">{s.id}</td>
                <td>{s.fullName}</td>
                <td>{s.gender}</td>
                <td>{s.className}</td>
                <td>{s.birthYear}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}