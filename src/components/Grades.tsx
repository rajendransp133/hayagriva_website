/** Stage class list that only wraps between whole grade names ("Grade I ·" never splits). */
export default function Grades({ grades }: { grades: string[] }) {
  return (
    <>
      {grades.map((g, i) => (
        <span key={g} className="whitespace-nowrap">
          {g}
          {i < grades.length - 1 ? " ·" : ""}
          {i < grades.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
