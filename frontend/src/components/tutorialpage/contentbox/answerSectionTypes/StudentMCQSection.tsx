"use client";

import { AnswerRequestType, MCQ, MCQRequest } from "@/types";
import { Button, Typography } from "@mui/material";
import * as React from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import { useState } from "react";

interface StudentMCQSectionProps {
  currSection: MCQ;
  setResponseData: (responseData: AnswerRequestType) => void;
}

/**
 * A component for displaying multiple choice questions for answering
 */
const StudentMCQSection: React.FC<StudentMCQSectionProps> = ({
  currSection,
  setResponseData,
}) => {
  const [value, setValue] = useState<string>("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);

    const responseData: MCQRequest = {
      time_taken: 1,
      response: event.target.value,
      attempt: 1, // TODO: fix
    };
    setResponseData(responseData);
    console.log(responseData);
  };

  const handleConsoleLog = () => {
    console.log("Selected option:", value);
    console.log("Currect section:", currSection);
    console.log("Available options:", currSection.options);
  };

  return (
    <>
      <Typography sx={{ fontWeight: "bold", my: "10px" }}>
        {currSection.question}
      </Typography>

      {/* MCQ options */}
      <FormControl>
        <RadioGroup
          name="mcq-options-group"
          value={value}
          onChange={handleChange}
        >
          {currSection.options.map((option, index) => (
            <FormControlLabel
              key={index}
              value={option}
              control={<Radio />}
              label={option}
            />
          ))}
        </RadioGroup>
      </FormControl>

      <Button onClick={handleConsoleLog}>Console Log!</Button>
    </>
  );
};

export default StudentMCQSection;