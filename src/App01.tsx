import { CourseForm } from "./components/CourseForm";
import { CourseList } from "./components/CourseList";

function App() {
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-4 text-center">ระบบจัดการรายวิชา</h1>
      <CourseForm />
      <CourseList />
    </div>
  );
}

export default App;
