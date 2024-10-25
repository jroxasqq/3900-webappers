import { Classroom, TutorialSummary } from "@/types";
import { Box } from "@mui/material";
import TutorialCard from "../tutorialcard/TutorialCard";
import { useEffect, useState } from "react";
import { fetchTutorials } from "@/src/fetchHelpers";

// A tab panel that displays a classroom's tutorials
const TutorialsTabPanel: React.FC<{
  classroom: Classroom;
}> = ({ classroom }) => {
  const [tutorials, setTutorials] = useState<TutorialSummary[]>([]);

  useEffect(() => {
    const loadTutorials = async () => {
      try {
        const data = await fetchTutorials(classroom._id);
        setTutorials(data);
      } catch (error) {
        console.log(error);
      }
    };

    loadTutorials();
  }, [classroom._id]);

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, paddingTop: 1 }}>
      {tutorials !== undefined ? (
        tutorials.map((x) => (
          <TutorialCard
            key={x.tutorial_id}
            tutorial={x}
            totalStudents={classroom.students.length}
          />
        ))
      ) : (
        <p>No available classes</p>
      )}
    </Box>
  );
};

export default TutorialsTabPanel;
