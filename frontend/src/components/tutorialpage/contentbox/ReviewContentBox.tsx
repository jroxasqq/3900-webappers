import { Box, Typography, useMediaQuery } from "@mui/material";

import StudentContentDisplay from "./StudentContentDisplay";
import StudentMCQSection from "./answerSectionTypes/StudentMCQSection";
import StudentHotspotSection from "./answerSectionTypes/StudentHotspotSection";

import { Hotspot, MCQ, TutorialContent } from "@/types";

type ReviewContentBoxProps = {
  selected: TutorialContent | null;
  response: string;
};

const ReviewContentBox: React.FC<ReviewContentBoxProps> = (props) => {
  const isNonMobile = useMediaQuery("(min-width:800px)");

  return (
    props.selected && (
      <Box
        sx={{
          width: isNonMobile ? "65vw" : "100%",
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
        <Typography sx={{ padding: "0.5rem 2.5rem", color: "white" }} variant="h5">
          {props.selected.title}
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
          {props.selected.type === "content" && (
            <StudentContentDisplay sectionContent={props.selected.content as object[]} />
          )}
          {props.selected.type === "multiple choice" && (
            <StudentMCQSection
              currSection={props.selected as MCQ}
              reviewResponse={props.response}
              hasNoAttempts={true}
            />
          )}
          {props.selected.type === "hotspot" && (
            <StudentHotspotSection
              currSection={props.selected as Hotspot}
              reviewResponse={props.response}
              hasNoAttempts={true}
            />
          )}
        </Box>
      </Box>
    )
  );
};

export default ReviewContentBox;
