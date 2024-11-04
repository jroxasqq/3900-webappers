import React from "react";
import { Button } from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { AnswerRequestType, Order } from "@/types";
import { fetchNextSection } from "@/src/fetchHelpers";

interface NextSectionButtonProps {
  tutorialId: string;
  contentId: string;
  responseData: AnswerRequestType;
  onNextSection: (nextContentId: Order) => void;
}

export const NextSectionButton: React.FC<NextSectionButtonProps> = ({
  tutorialId,
  contentId,
  responseData,
  onNextSection,
}) => {
  const handleClick = async () => {
    console.log("you clicked NextSectionButton");
    console.log(`responseData:`);
    console.log(responseData);
    try {
      const nextContentId = await fetchNextSection(
        tutorialId,
        contentId,
        responseData
      );
      // console.log(nextContentId);
      onNextSection(nextContentId); // Pass the next ID back to the parent component
    } catch (error) {
      console.error("Error fetching next section:", error);
    }
  };

  return (
    <Button
      variant="contained"
      sx={{ backgroundColor: "#8d5dd7", mt: "16px" }}
      onClick={handleClick}
    >
      <NavigateNextIcon />
    </Button>
  );
};
