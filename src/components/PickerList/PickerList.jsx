import "./PickerList.css";
import { PickerItem } from "../PickerItem/PickerItem";

export function PickerList(props) {
  // Héritage BEM
  const parentClass = props.parentClass + " Choose";
  const pickerItems = [
    {
      id: 1,
      currentClass: "easy",
      content: "Easy",
    },
    {
      id: 2,
      currentClass: "moderate",
      content: "Moderate",
    },
    {
      id: 3,
      currentClass: "hard",
      content: "Hard",
    },
    {
      id: 4,
      currentClass: "insane",
      content: "Insane",
    },
  ];
  return (
    <section className={parentClass}>
      <h2 className="Choose-title">Pick your difficulty</h2>
      <ul className="Choose-itemBox">
        {pickerItems.map((item) => {
          return (
            <PickerItem
              parentClass={"Choose-item"}
              key={item.id}
              currentClass={item.currentClass}
              content={item.content}
              setHasDifficulty={props.setHasDifficulty}
              hasDifficulty={props.hasDifficulty}
            />
          );
        })}
      </ul>
    </section>
  );
}
