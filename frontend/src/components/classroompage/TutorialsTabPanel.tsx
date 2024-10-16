import { Classroom, TutorialSummary } from "@/types";
import { Box } from "@mui/material";
import TutorialCard from "../tutorialcard/TutorialCard";

// A tab panel that displays a classroom's tutorials
const TutorialsTabPanel: React.FC<{
  classroom: Classroom;
}> = ({ classroom }) => {
  // TODO: replace with api call to fetch each tutorial using classroom.tutorials
  const now: Date = new Date();
  const deadline: Date = new Date(now.setDate(now.getDate() + 14));
  const tutorials: TutorialSummary[] = [
    {
      tutorial_id: "1",
      title: "Week 1 Preparation",
      status: "Open",
      submissions: [1],
      colour: "#5E87D8",
      deadline: deadline,
      release_date: now,
    },
  ];

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, paddingTop: 1 }}>
      {tutorials.map((x) => (
        <TutorialCard
          key={x.tutorial_id}
          tutorial={x}
          totalStudents={classroom.students.length}
        />
      ))}
    </Box>
  );
};

export default TutorialsTabPanel;
