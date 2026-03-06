/* import { useState } from 'react';*/
import "./Display.css";

export default function Display(props) {
  const difficulty = props.hasDifficulty ? " " + props.hasDifficulty : "";
  const parentClass = props.parentClass
    ? " " + props.parentClass + "-display"
    : "";
  const currentClass = "Display " + difficulty + parentClass;
  return (
    <section className={currentClass}>
      <h2 className="Display-title">Selected difficulty</h2>
      <p className="Display-message">
        {props.hasDifficulty ? props.hasDifficulty : "No difficulty chosen yet"}
      </p>
    </section>
  );
}
