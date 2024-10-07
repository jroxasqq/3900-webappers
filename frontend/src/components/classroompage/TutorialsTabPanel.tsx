import { Classroom } from "@/types";
import { Box } from "@mui/material";
import TutorialCard from "../tutorialcard/TutorialCard";

// A tab panel that displays a classroom's tutorials
const TutorialsTabPanel: React.FC<{
  classroom: Classroom;
}> = ({ classroom }) => {
  // TODO: replace with api call to fetch each tutorial using classroom.tutorials
  const tutorials = [
    {
      _id: "1",
      name: "Week 1",
      status: "Closed",
      submissions: [1, 2, 3, 4, 5],
      colour: "#5E87D8",
    },
    {
      _id: "2",
      name: "Week 2",
      status: "Open",
      submissions: [1, 2, 3],
      colour: "#5E87D8",
    },
    {
      _id: "3",
      name: "Week 3",
      status: "Open",
      submissions: [],
      colour: "#5E87D8",
    },
  ];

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
