import { useCourseStore } from "../store/courseStore";

interface Props {
  id: string;
}

export const DropButton = ({ id }: Props) => {
  const dropCourse = useCourseStore((state) => state.dropCourse);
  return (
    <button onClick={() => dropCourse(id)} className="bg-red-500 text-white px-2 py-1 rounded">
      ถอน
    </button>
  );
};
