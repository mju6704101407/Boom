import { useCourseStore } from "../store/courseStore";
import { DropButton } from "./DropButton";
import { useState } from "react";

export const CourseList = () => {
  const courses = useCourseStore((state) => state.courses);
  const gpa = useCourseStore((state) => state.calculateGPA());

  const [filter, setFilter] = useState<"all" | "active" | "dropped">("all");

  const filteredCourses = courses.filter((c) => 
    filter === "all" ? true : filter === "active" ? !c.dropped : c.dropped
  );

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-bold mb-2">รายวิชา</h2>

      {/* Filter */}
      <div className="mb-2">
        <button className={`px-3 py-1 mr-2 rounded ${filter==="all"?"bg-blue-500 text-white":"bg-gray-200"}`} onClick={()=>setFilter("all")}>ทั้งหมด</button>
        <button className={`px-3 py-1 mr-2 rounded ${filter==="active"?"bg-blue-500 text-white":"bg-gray-200"}`} onClick={()=>setFilter("active")}>ยังเรียน</button>
        <button className={`px-3 py-1 rounded ${filter==="dropped"?"bg-blue-500 text-white":"bg-gray-200"}`} onClick={()=>setFilter("dropped")}>ถอนแล้ว</button>
      </div>

      <table className="w-full border-collapse border">
        <thead>
          <tr>
            <th className="border p-1">รหัส</th>
            <th className="border p-1">ชื่อวิชา</th>
            <th className="border p-1">หน่วยกิต</th>
            <th className="border p-1">อาจารย์</th>
            <th className="border p-1">เกรด</th>
            <th className="border p-1">สถานะ</th>
          </tr>
        </thead>
        <tbody>
          {filteredCourses.map(c => (
            <tr key={c.id} className={c.dropped ? "line-through text-gray-400" : ""}>
              <td className="border p-1">{c.code}</td>
              <td className="border p-1">{c.nameTH}</td>
              <td className="border p-1">{c.credit}</td>
              <td className="border p-1">{c.teacher}</td>
              <td className={`border p-1 ${c.grade === "F" ? "text-red-600 font-bold" : ""}`}>{c.grade}</td>
              <td className="border p-1">{c.dropped ? "ถอนแล้ว" : <DropButton id={c.id} />}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mt-2 font-bold">GPA ปัจจุบัน: {gpa}</p>
    </div>
  );
};
