import { Hotspot, MCQ, Order, TutorialContent } from "@/types";
import { Box, Typography, useMediaQuery } from "@mui/material";
import React, { useState } from "react";
import StudentContentDisplay from "./StudentContentDisplay";
import StudentMCQSection from "./answerSectionTypes/StudentMCQSection";
import NextSectionButton from "./NextSectionButton";
import StudentHotspotSection from "./answerSectionTypes/StudentHotspotSection";
import { Dayjs } from "dayjs";

interface StudentContentBoxProps {
  currSection: TutorialContent | null;
  tutorialId: string;
  onNextSection: (nextContentId: Order) => void;
  startTime: Dayjs | null;
  hasNoAttempts: boolean;
}

/**
 * A component for displaying a tutorial section to a student
 */
const StudentContentBox: React.FC<StudentContentBoxProps> = ({
  currSection,
  tutorialId,
  onNextSection,
  startTime,
  hasNoAttempts,
}) => {
  const [responseData, setResponseData] = useState({});
  const [reattemptMessage, setReattemptMessage] = useState("");
  const isNonMobile = useMediaQuery('(min-width:800px)');

  if (!currSection) {
    return (
      <Box
        sx={{
          width: "65em",
          minHeight: "30em",
          paddingBottom: "1em",
          backgroundColor: "#8d5dd7",
          borderRadius: "0.5em",
          overflow: "hidden",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          boxShadow: "0 0 10px black",
        }}
      >
        <Typography
          sx={{ padding: "0.5rem 2.5rem", color: "white" }}
          variant="h5"
        >
          No content available
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: isNonMobile ? "65vw": "100%",
        // minHeight: "25em",
        paddingBottom: "1em",
        backgroundColor: "#8d5dd7",
        borderRadius: "0.5em",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 0 10px black",
      }}
    >
      <Typography
        sx={{ padding: "0.5rem 2.5rem", color: "white" }}
        variant="h5"
      >
        {currSection.title}
      </Typography>
      <Box
        sx={{
          padding: "1rem 2.5rem",
          flexGrow: 1,
          backgroundColor: "white",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {currSection.type === "content" && (
          <StudentContentDisplay
            sectionContent={currSection.content as object[]}
            setResponseData={setResponseData}
          />
        )}
        {currSection.type === "multiple choice" && (
          <StudentMCQSection
            currSection={currSection as MCQ}
            setResponseData={setResponseData}
            hasNoAttempts={hasNoAttempts}
          />
        )}
        {currSection.type === "hotspot" && (
          <StudentHotspotSection
            currSection={currSection as Hotspot}
            setResponseData={setResponseData}
            hasNoAttempts={hasNoAttempts}
          />
        )}
        <Typography
          sx={{
            color: "red",
            fontWeight: "bold",
          }}
        >
          {reattemptMessage}
        </Typography>
        <NextSectionButton
          tutorialId={tutorialId}
          contentId={currSection._id}
          responseData={responseData}
          setResponseData={setResponseData}
          adaptiveData={currSection.adaptive_pathway}
          setReattemptMessage={setReattemptMessage}
          onNextSection={onNextSection}
          startTime={startTime}
          hasNoAttempts={hasNoAttempts}
        />
      </Box>
    </Box>
  );
};

export default StudentContentBox;
