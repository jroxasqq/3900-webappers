import React from "react";
import { Button } from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { AnswerRequestType, Order } from "@/types";
import { fetchNextSection } from "@/src/fetchHelpers";
import dayjs, { Dayjs } from "dayjs";

interface NextSectionButtonProps {
  tutorialId: string;
  contentId: string;
  responseData: AnswerRequestType;
  onNextSection: (nextContentId: Order) => void;
  startTime: Dayjs | null;
}

/**
 * An button for submitting an answer on a tutorial question
 * and navigating to the next question.
 */
const NextSectionButton: React.FC<NextSectionButtonProps> = ({
  tutorialId,
  contentId,
  responseData,
  onNextSection,
  startTime,
}) => {
  const handleClick = async () => {
    responseData.time_taken = dayjs().diff(startTime, "second");

    try {
      const nextContentId = await fetchNextSection(
        tutorialId,
        contentId,
        responseData
      );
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

export default NextSectionButton;