// backend/services/studentDatabase.js
import { BTree } from "../models/BTree.js";
import { initialStudents } from "../data/initialData.js";

class StudentDatabase {
  constructor() {
    this.students = [...initialStudents];
    this.logs = ["Khởi tạo hệ thống với dữ liệu sinh viên ban đầu."];
    this.idIndex = new BTree();
    this.nameIndex = new BTree();
    this.rebuildIndexes();
  }

  normalizeName(value) {
    return (value || "").trim().toLowerCase();
  }

  rebuildIndexes() {
    this.idIndex = new BTree();
    this.nameIndex = new BTree();

    for (const student of this.students) {
      this.idIndex.insert(student.id, student.id);
      this.nameIndex.insert(this.normalizeName(student.fullName), student.id);
    }
  }

  addLog(message) {
    this.logs.unshift(message);
    this.logs = this.logs.slice(0, 12);
  }

  getAllStudents() {
    return this.students;
  }

  getStatus(message = "Sẵn sàng thao tác.") {
    return {
      message,
      mainTable: this.students,
      treeMaSV: this.idIndex.toTreeObject(),
      treeHoTen: this.nameIndex.toTreeObject(),
      logs: this.logs,
      stats: {
        totalStudents: this.students.length,
      },
    };
  }

  addStudent(student) {
    const id = (student.id || "").trim();
    const fullName = (student.fullName || "").trim();

    if (!id || !fullName) {
      throw new Error("Mã SV và họ tên là bắt buộc.");
    }

    if (this.students.some((s) => s.id === id)) {
      throw new Error("Mã SV đã tồn tại.");
    }

    const newStudent = {
      id,
      fullName,
      gender: student.gender || "Nam",
      className: student.className || "",
      birthYear: student.birthYear || "",
    };

    this.students.push(newStudent);
    this.idIndex.insert(newStudent.id, newStudent.id);
    this.nameIndex.insert(this.normalizeName(newStudent.fullName), newStudent.id);

    this.addLog(`Đã thêm sinh viên ${newStudent.id} - ${newStudent.fullName}`);
    return this.getStatus("Đã thêm sinh viên.");
  }

  deleteStudent(id) {
    const index = this.students.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new Error("Không tìm thấy sinh viên.");
    }

    const target = this.students[index];
    this.students.splice(index, 1);

    this.idIndex.remove(target.id, target.id);
    this.nameIndex.remove(this.normalizeName(target.fullName), target.id);

    this.addLog(`Đã xóa sinh viên ${target.id} - ${target.fullName}`);
    return this.getStatus("Đã xóa sinh viên.");
  }

  searchById(id) {
    const ids = this.idIndex.search((id || "").trim());
    return this.students.filter((s) => ids.includes(s.id));
  }

  searchByName(name) {
    const ids = this.nameIndex.search(this.normalizeName(name));
    return this.students.filter((s) => ids.includes(s.id));
  }
}

export const studentDatabase = new StudentDatabase();