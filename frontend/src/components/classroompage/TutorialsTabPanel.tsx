import { Classroom, TutorialSummary } from "@/types";
import { Box } from "@mui/material";
import TutorialCard from "../tutorialcard/TutorialCard";

// A tab panel that displays a classroom's tutorials
const TutorialsTabPanel: React.FC<{
  classroom: Classroom;
}> = ({ classroom }) => {
  // TODO: replace with api call to fetch each tutorial using classroom.tutorials
  const tutorials: TutorialSummary[] = [];

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, paddingTop: 1 }}>
      {tutorials.map((x) => (
        <TutorialCard
          key={x._id}
          tutorial={x}
          totalStudents={classroom.students.length}
        />
      ))}
    </Box>
  );
};

export default TutorialsTabPanel;
