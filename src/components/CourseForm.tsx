import { useState } from "react";
import type { Course } from "../store/courseStore";
import { useCourseStore } from "../store/courseStore";
import { v4 as uuidv4 } from "uuid";
// ...existing code...

export const CourseForm = () => {
  const addCourse = useCourseStore((state) => state.addCourse);

  const [code, setCode] = useState("");
  const [nameTH, setNameTH] = useState("");
  const [nameEN, setNameEN] = useState("");
  const [credit, setCredit] = useState(3);
  const [teacher, setTeacher] = useState("");
  const [grade, setGrade] = useState<Course["grade"]>("A");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCourse({ id: uuidv4(), code, nameTH, nameEN, credit, teacher, grade });
    setCode(""); setNameTH(""); setNameEN(""); setCredit(3); setTeacher(""); setGrade("A");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded mb-4">
      <div className="flex flex-col gap-2">
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="รหัสวิชา" className="border p-1" required />
        <input value={nameTH} onChange={(e) => setNameTH(e.target.value)} placeholder="ชื่อวิชา (ไทย)" className="border p-1" required />
        <input value={nameEN} onChange={(e) => setNameEN(e.target.value)} placeholder="ชื่อวิชา (EN)" className="border p-1" required />
        <input type="number" value={credit} onChange={(e) => setCredit(+e.target.value)} placeholder="หน่วยกิต" className="border p-1" min={1} required />
        <input value={teacher} onChange={(e) => setTeacher(e.target.value)} placeholder="ชื่ออาจารย์" className="border p-1" required />
        <select value={grade} onChange={(e) => setGrade(e.target.value as Course["grade"])} className="border p-1">
          {["A","B+","B","C+","C","D+","D","F"].map(g => <option key={g} value={g}>{g}</option>)}
        </select>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded mt-2">เพิ่มรายวิชา</button>
      </div>
    </form>
  );
};
