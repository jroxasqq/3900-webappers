import React from "react";
import { Button } from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { AdaptiveData, AnswerRequestType, Order } from "@/types";
import { fetchNextSection } from "@/src/helpers/apiHelpers";
import dayjs, { Dayjs } from "dayjs";

interface NextSectionButtonProps {
  tutorialId: string;
  contentId: string;
  responseData: AnswerRequestType;
  setResponseData: (_: AnswerRequestType) => void;
  adaptiveData: AdaptiveData;
  setReattemptMessage: (_: string) => void;
  onNextSection: (nextContentId: Order) => void;
  startTime: Dayjs | null;
  hasNoAttempts: boolean;
}

/**
 * An button for submitting an answer on a tutorial question
 * and navigating to the next question.
 */
const NextSectionButton: React.FC<NextSectionButtonProps> = ({
  tutorialId,
  contentId,
  responseData,
  setResponseData,
  adaptiveData,
  setReattemptMessage,
  onNextSection,
  startTime,
  hasNoAttempts,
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

      if (contentId !== nextContentId) {
        setResponseData({ ...responseData, attempt: 1 });
        setReattemptMessage("");
      } else {
        // This must be a re-attempt of the same section.
        if ("attempt" in responseData && "attempts" in adaptiveData) {
          // Increment attempts.
          setResponseData({
            ...responseData,
            attempt: responseData.attempt + 1,
          });

          // Set the appropriate re-attempt message.
          setReattemptMessage(
            `Incorrect, ${
              adaptiveData.attempts - responseData.attempt
            } attempt(s) remaining`
          );
        }
      }
    } catch (error) {
      console.error("Error fetching next section:", error);
    }
  };

  return (
    <Button
      variant="contained"
      sx={{ backgroundColor: "#8d5dd7", mt: "16px" }}
      onClick={handleClick}
      disabled={hasNoAttempts}
    >
      <NavigateNextIcon />
    </Button>
  );
};

export default NextSectionButton;
