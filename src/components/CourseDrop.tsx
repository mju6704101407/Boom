import { useCourseStore } from "../store/courseStore";

export default function CourseDrop() {
  const droppedCourses = useCourseStore((state) =>
    state.courses.filter((c) => c.dropped)
  );

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 border border-pink-200">
      <h2 className="text-xl font-bold text-pink-600 mb-4">🗑️ รายวิชาที่ถอน</h2>
      {droppedCourses.length === 0 ? (
        <p className="text-gray-500">ยังไม่มีรายวิชาที่ถอน</p>
      ) : (
        <ul className="list-disc ml-6 text-gray-700">
          {droppedCourses.map((c) => (
            <li key={c.id}>
              {c.code} - {c.nameTH} ({c.credit} หน่วยกิต)
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
