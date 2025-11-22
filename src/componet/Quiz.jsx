import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { questions } from "../question";

const Quiz = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const userData = location.state; // Form ka data

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === questions[current].answer) setScore(score + 1);
  };

  const handleNext = () => {
    setSelected(null);
    const nextQ = current + 1;

    if (nextQ < questions.length) {
      setCurrent(nextQ);
    } else {
      setShowScore(true);

      navigate("/dashboard", {
        state: {
          ...userData,
          score: score + (selected === questions[current].answer ? 1 : 0),
        },
      });
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">

      {!showScore && (
        <>
          <h2 className="text-xl font-bold mb-4">
            Question {current + 1} / {questions.length}
          </h2>

          <p className="text-lg font-semibold mb-4">
            {questions[current].question}
          </p>

          <div className="space-y-3">
            {questions[current].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                className={`w-full p-3 rounded border 
                  ${
                    selected === opt ? "bg-blue-500 text-white" : "bg-gray-100"
                  }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-full mt-6 bg-blue-600 text-white p-3 rounded"
          >
            Next
          </button>
        </>
      )}
    </div>
  );
};

export default Quiz;
