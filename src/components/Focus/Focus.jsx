import React from "react";
import TrueFocus from "../reactbits/TrueFocus/TrueFocus";
import "./Focus.css";
const Focus = () => {
  return (
    <div className="focus-container" id="why-work">
      <div className="why-hire-me">
        <TrueFocus
          sentence="Why Work With Me?"
          manualMode={true}
          blurAmount={2}
          borderColor="blue"
          animationDuration={2}
          pauseBetweenAnimations={1}
        />
        <ul>
          <li>
            <b>Backend-Focused, Full-Stack Capable:</b> Skilled in React and
            Django, primarily specializing in backend development but can
            deliver full-stack solutions when needed.
          </li>
          <li>
            <b>Reliable Under Pressure:</b> Comfortable handling tight deadlines
            and high-pressure projects without sacrificing quality.
          </li>
          <li>
            <b>Clear Communicator:</b> I keep clients and teammates updated,
            ensuring smooth collaboration from start to finish.
          </li>
          <li>
            <b>Fair & Flexible Rates:</b> I charge reasonable fees tailored to
            each project’s scope and complexity.
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Focus;
