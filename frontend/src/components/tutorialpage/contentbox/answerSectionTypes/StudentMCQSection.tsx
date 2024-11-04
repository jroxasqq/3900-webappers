"use client";

import { MCQ, MCQRequest } from "@/types";
import { Button, Typography } from "@mui/material";
import * as React from "react";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import { useState } from "react";
import dayjs, { Dayjs } from "dayjs";

interface StudentMCQSectionProps {
  currSection: MCQ;
  setResponseData: Function;
  startTime: Dayjs | null;
}

export const StudentMCQSection: React.FC<StudentMCQSectionProps> = ({
  currSection,
  setResponseData,
  startTime,
}) => {
  const [value, setValue] = useState<string>("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);

    const endTime = dayjs();
    const timeSpent = endTime.diff(startTime, "second");

    const responseData: MCQRequest = {
      time_taken: timeSpent,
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
    console.log("Time currently spent:", dayjs().diff(startTime, "second"));
  };

  return (
    <>
      <Typography sx={{ fontWeight: "bold", my: "10px" }}>
        {currSection.question}
      </Typography>

      {/* MCQ options */}
      <FormControl>
        <RadioGroup
          aria-labelledby="mcq-options-group"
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
