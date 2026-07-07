import React, { useState } from "react";
import { FaPlus, FaMinus, FaReply } from "react-icons/fa6";

export default function Scorecard({ score }) {
  const [postScore, setPostScore] = useState(score);
  const [plusButtonDisable, setPlusButtonDisable] = useState(false);
  const [minusButtonDisable, setMinusButtonDisable] = useState(false);

  return (
    <div className="points-container">
      <button
        type="button"
        disabled={plusButtonDisable}
        onClick={() => {
          setPostScore(postScore + 1);
          setPlusButtonDisable(true);
        }}
      >
        {" "}
        <FaPlus className="score-icon" />
      </button>

      <p className="text-2 text-Purple-600">{postScore}</p>
      <button
        disabled={minusButtonDisable}
        type="button"
        onClick={() => {
          setPostScore(postScore - 1);
          setMinusButtonDisable(true);
        }}
      >
        <FaMinus className="score-icon" />
      </button>
    </div>
  );
}
