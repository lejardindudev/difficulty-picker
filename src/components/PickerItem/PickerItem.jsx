import "./PickerItem.css";
import { useState } from "react";

export function PickerItem(props) {
  const [active, setActive] = useState(false);

  const handleClick = () => {
    props.setHasDifficulty(props.currentClass);

    setActive(!active);
  };

  // Définition de la classe active
  const activeClass =
    props.currentClass === props.hasDifficulty ? "active" : "";

  const parentClass =
    props.parentClass + " Item " + props.currentClass + " " + activeClass;
  return (
    <li className={parentClass} onClick={handleClick}>
      {props.content}
    </li>
  );
}
