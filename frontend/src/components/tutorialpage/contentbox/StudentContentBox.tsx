import { TutorialContent } from "@/types";
import { Box, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import TextEditor from "./sectiontypes/content/TextEditor";

interface StudentContentBoxProps {
  currSection: TutorialContent | null;
}

const StudentContentBox: React.FC<StudentContentBoxProps> = ({
  currSection,
}) => {
  const [sectionContent, setSectionContent] = useState(
    currSection?.content || {}
  );

  useEffect(() => {
    if (currSection) {
      setSectionContent(currSection.content || {});
    }
  }, [currSection]);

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
        width: "65em",
        minHeight: "30em",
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
        {/* {currSection.type === "content" && (
          <TextEditor
            editable={false}
            sectionContent={sectionContent}
            setSectionContent={setSectionContent}
          />
        )} */}
        {/* You can render additional content related to the question here */}
      </Box>
    </Box>
  );
};

export default StudentContentBox;
