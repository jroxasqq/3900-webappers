import { Hotspot, MCQ, StudentResponseSummary, Tutorial, TutorialContent, UserStats } from "@/types";
import { Box, IconButton, Paper, Typography } from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import { useEffect, useState } from "react";
import { fetchRawContent, fetchTutorial, fetchTutorialStudentResponsesById } from "@/src/helpers/apiHelpers";
import StudentMCQSection from "../contentbox/answerSectionTypes/StudentMCQSection";
import StudentHotspotSection from "../contentbox/answerSectionTypes/StudentHotspotSection";

const style = {
  width: "80vw",
  marginTop: 1,
  padding: 4,
  display: "flex",
  gap: 3,
};

/**
 * Displays a list of student's responses to a specific tutorial
 */
const IndividualSubmission: React.FC<{
  student: UserStats;
  back: () => void;
  tutorialId: string;
}> = ({ student, back, tutorialId }) => {
  const [tutorial, setTutorial] = useState<Tutorial | null>(null);
  const [order, setOrder] = useState<TutorialContent[]>([]);
  const [allContent, setAllContent] = useState<TutorialContent[]>([]);
  const [responses, setResponses] = useState<StudentResponseSummary[]>([]);

  // Fetch tutorial
  useEffect(() => {
    fetchTutorial(tutorialId, setTutorial);
  }, [tutorialId]);

  // Fetch progress for sidebar
  useEffect(() => {
    const fetchOrderedContent = async () => {
      try {
        fetchRawContent(tutorialId, setAllContent);
        const fetchedResponses: StudentResponseSummary[] = await fetchTutorialStudentResponsesById(
          tutorialId,
          student.id,
        );
        setResponses(fetchedResponses);
      } catch (error) {
        console.log(error);
      }
    };

    fetchOrderedContent();
  }, [tutorial]);

  useEffect(() => {
    // Filter out content from the order if no response exists for it.
    if (responses && allContent) {
      const responseContentTitles = new Set(responses.map((r) => r.title));
      setOrder(
        allContent.filter(
          (content) => content.type === "content" || responseContentTitles.has(content.title)
        )
      );
    }
  }, [allContent, responses]);

  const getResponse = (content: TutorialContent) => {
    if (content) {
      return responses.filter((r) => r.content_id === content._id)[0].response;
    }
    return "";
  };

  const markResponse = (content: TutorialContent) => {
    if (content.type === "multiple choice" && getResponse(content) === content.correct_answer) {
      return <Typography variant="h6" color="success"> Correct </Typography>;
    } else if (content.type === "multiple choice" && getResponse(content) === content.answer_region) {
      return <Typography variant="h6" color="success"> Correct </Typography>;
    }  else {
      return <Typography variant="h6" color="error"> Incorrect </Typography>
    }
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Paper sx={style}>
        <IconButton onClick={back}>
          <ArrowBackIosIcon />
        </IconButton>
        <Box>
          <Typography variant="h5">
            {student.name} - {student.zid}
          </Typography>
          <Typography variant="button">
            {`Score: ${student.score} - Status: ${student.progress_status} - Time Taken: ${student.time}`}
          </Typography>
        </Box>
      </Paper>
      { order.filter(c => c.type != "content").map(content =>
        <Paper sx={{...style, display: 'block', padding: 5 }} key={content._id}>
          <Box sx ={{ display: 'flex', justifyContent: 'space-between'}}>
            <Typography variant="h5">
              {content.title}
            </Typography>
            {markResponse(content)}
          </Box>
          <Box
            sx={{
              flexGrow: 1,
              backgroundColor: "white",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {content.type === "multiple choice" && (
              <StudentMCQSection
                currSection={content as MCQ}
                reviewResponse={getResponse(content)}
                hasNoAttempts={true}
              />
            )}
            {content.type === "hotspot" && (
              <StudentHotspotSection
                currSection={content as Hotspot}
                reviewResponse={getResponse(content)}
                hasNoAttempts={true}
              />
            )}
          </Box>
        </Paper>
      )}
    </Box>
  );
};

export default IndividualSubmission;
