import { Classroom, TutorialSummary } from "@/types";
import { Box } from "@mui/material";
import TutorialCard from "../tutorialcard/TutorialCard";
import { useEffect, useState } from "react";

// A tab panel that displays a classroom's tutorials
const TutorialsTabPanel: React.FC<{
  classroom: Classroom;
}> = ({ classroom }) => {
  const [tutorials, setTutorials] = useState<TutorialSummary[]>([]);

  useEffect(() => {
    const fetchTutorials = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        console.log("Authorization token is missing");
        return;
      }
      try {
        const response = await fetch(
          `/api/classrooms/${classroom._id}/tutorials`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setTutorials(data);
        } else {
          const errRes = await response.json();
          console.log(`${errRes}`);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchTutorials();
  }, [classroom._id]);

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, paddingTop: 1 }}>
      {tutorials.length > 0 &&
        tutorials.map((x) => (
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
