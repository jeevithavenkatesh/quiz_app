import React from "react";

function Question({ data, selected, onAnswer }) {
  return (
    <div>
      <h3>{data.question}</h3>

      <img src={data.image} alt="question" width="200" />

      {data.options.map((opt) => {
        let color = "";

        if (selected) {
          if (opt === data.answer) color = "green";
          else if (opt === selected) color = "red";
        }

        return (
          <label key={opt} style={{ display: "block", color }}>
            <input
              type="radio"
              checked={selected === opt}
              onChange={() => onAnswer(data.id, opt)}
            />
            {opt}
          </label>
        );
      })}
    </div>
  );
}

export default Question;