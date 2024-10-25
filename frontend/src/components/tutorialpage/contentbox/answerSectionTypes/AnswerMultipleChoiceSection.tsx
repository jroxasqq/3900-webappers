"use client";

import React, { useState } from "react";

export const AnswerMultipleChoiceSection = () => {
  const [question, setQuestion] = useState({});

  console.log(question);
  setQuestion({
    type: "multiple choice",
    title: "2.1 Water",
    question: "What is the chemical symbol for water?",
    options: ["H2", "O2", "CO2", "H20"],
    correct_answer: "H20",
    adaptive_pathway: {
      type: "right and wrong",
      on_correct: undefined,
      on_incorrect: undefined,
    },
  });

  return <div>answerMultipleChoiceSection</div>;
};
