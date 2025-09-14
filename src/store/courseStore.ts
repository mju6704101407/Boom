import { create } from "zustand";

export interface Course {
  id: string;
  code: string;
  nameTH: string;
  nameEN: string;
  credit: number;
  teacher: string;
  grade: "A" | "B+" | "B" | "C+" | "C" | "D+" | "D" | "F";
  dropped?: boolean;
}

interface CourseState {
  courses: Course[];
  addCourse: (course: Course) => void;
  dropCourse: (id: string) => void;
  calculateGPA: () => number;
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [
    { id: "1", code: "10301211", nameTH: "คณิตศาสตร์สำหรับวิทยาการคอมพิวเตอร์", nameEN: "Mathematics for Computer Science", credit: 3, teacher: "อ.สมชาย", grade: "A" },
    { id: "2", code: "10301223", nameTH: "ฐานข้อมูลโครงสร้างเชิงสัมพันธ์", nameEN: "Structure Relational Database", credit: 3, teacher: "อ.สมหญิง", grade: "B+" },
    { id: "3", code: "10700313", nameTH: "ภาษาอังกฤษเชิงวิทยาศาสตร์และนวัตกรรม", nameEN: "English for Science and Innovation", credit: 2, teacher: "อ.วิไล", grade: "B" },
    { id: "4", code: "10301225", nameTH: "วิศวกรรมซอฟต์แวร์", nameEN: "Software Engineering", credit: 3, teacher: "อ.กิตติ", grade: "A" },
    { id: "5", code: "10301231", nameTH: "เว็บเทคโนโลยี", nameEN: "Web Technology", credit: 3, teacher: "อ.สุดา", grade: "C+" },
    { id: "6", code: "10301222", nameTH: "โครงสร้างข้อมูลและอัลกอริทึม", nameEN: "Data Structure and Algorithm", credit: 3, teacher: "อ.อนันต์", grade: "B+" },
  ],
  addCourse: (course) => set((state) => ({ courses: [...state.courses, course] })),
  dropCourse: (id) => set((state) => ({
    courses: state.courses.map((c) => c.id === id ? { ...c, dropped: true } : c),
  })),
  calculateGPA: () => {
    const validCourses = get().courses.filter((c) => !c.dropped);
    if (validCourses.length === 0) return 0;

    const gradeMap: Record<Course["grade"], number> = {
      A: 4, "B+": 3.5, B: 3, "C+": 2.5, C: 2, "D+": 1.5, D: 1, F: 0,
    };

    const totalCredits = validCourses.reduce((sum, c) => sum + c.credit, 0);
    const totalPoints = validCourses.reduce((sum, c) => sum + gradeMap[c.grade] * c.credit, 0);

    return +(totalPoints / totalCredits).toFixed(2);
  },
}));
