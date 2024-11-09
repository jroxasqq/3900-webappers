"use client";

import { MCQ, MCQRequest } from "@/types";
import { Typography } from "@mui/material";
import * as React from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import { useState } from "react";

interface StudentMCQSectionProps {
  currSection: MCQ;
  setResponseData?: (_: (prevResponseData: MCQRequest) => MCQRequest) => void;
  reviewResponse?: string;
  hasNoAttempts: boolean;
}

/**
 * A component for displaying multiple choice questions for answering
 */
const StudentMCQSection: React.FC<StudentMCQSectionProps> = ({
  currSection,
  setResponseData,
  reviewResponse,
  hasNoAttempts,
}) => {
  const [value, setValue] = useState<string>(reviewResponse ? reviewResponse : "");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);

    if (setResponseData) {
      setResponseData((prevResponseData: MCQRequest) => ({
        time_taken: 1,
        response: event.target.value,
        attempt: prevResponseData.attempt || 1,
      }));
    }
  };

  return (
    <>
      <Typography sx={{ fontWeight: "bold", my: "10px" }}>{currSection.question}</Typography>

      {/* MCQ options */}
      <FormControl disabled={hasNoAttempts}>
        <RadioGroup name="mcq-options-group" value={value} onChange={handleChange}>
          {currSection.options.map((option, index) => (
            <FormControlLabel
              sx={{
                backgroundColor:
                  hasNoAttempts && option === currSection.correct_answer
                    ? "lightgreen"
                    : hasNoAttempts && option === value
                    ? "lightcoral"
                    : "",
              }}
              key={index}
              value={option}
              control={<Radio />}
              label={option}
            />
          ))}
        </RadioGroup>
      </FormControl>
    </>
  );
};

export default StudentMCQSection;
