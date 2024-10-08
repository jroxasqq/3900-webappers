import { Classroom, User } from "@/types";
import { Box, IconButton, Paper, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import CircleIcon from "@mui/icons-material/Circle";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useEffect, useState } from "react";
import axios from "axios";
import config from "@/src/config.json";

// A tab panel that displays classroom join codes and members
const MembersTabPanel: React.FC<{
  classroom: Classroom;
}> = ({ classroom }) => {
  const [instructors, setInstructors] = useState<User[]>([]);
  const [students, setStudents] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [showInstructorCode, setShowInstructorCode] = useState<boolean>(false);

  useEffect(() => {
    const fetchRole = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");

        const res = await axios.get(`${config.BASE_URL}/api/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRole(res.data.role);
      } catch (error) {
        console.log(error);
      }
    };
    fetchRole();
  }, []);

  const fetchUser = (userId: string) => {
    const token = localStorage.getItem("token");

    return axios
      .get(`${config.BASE_URL}/api/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => res.data)
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    const fetchMembers = async () => {
      Promise.all(classroom.educators.map(fetchUser))
        .then((res) => setInstructors(res))
        .catch((e) => console.log(e));

      Promise.all(classroom.students.map(fetchUser))
        .then((res) => setStudents(res))
        .catch((e) => console.log(e));
    };

    fetchMembers();
  }, []);

  const leaveClassroom = async (userId: string) => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.delete(
        `${config.BASE_URL}/api/classrooms/remove_users/${classroom._id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          data: { user_ids: [userId] },
        }
      );

      console.log(res);

      // Update members state.
      setInstructors(instructors.filter((x) => x._id !== userId));
      setStudents(students.filter((x) => x._id !== userId));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <Paper
        sx={{
          width: "80vw",
          marginTop: 1,
          padding: 4,
          display: "flex",
          flexDirection: "column",
          gap: 3,
        }}
      >
        <Box sx={{ display: "flex", gap: 40 }}>
          <Box>
            <Typography variant="h6">Student Join Code</Typography>
            <Typography variant="h6" color="#3235FF" fontWeight="bold">
              {classroom.join_code}
            </Typography>
          </Box>
          {role === "educator" && (
            <Box>
              <Box sx={{ display: "flex" }}>
                <Typography variant="h6">Instructor Join Code</Typography>
                <IconButton
                  onClick={() => setShowInstructorCode((prev) => !prev)}
                  sx={{ ml: "10px", p: "0" }}
                >
                  {showInstructorCode ? (
                    <VisibilityOffIcon />
                  ) : (
                    <VisibilityIcon />
                  )}
                </IconButton>
              </Box>
              <Typography variant="h6" color="#3235FF" fontWeight="bold">
                {showInstructorCode ? classroom.instructor_code : "••••••"}
              </Typography>
            </Box>
          )}
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography variant="h6">Instructors</Typography>
          {instructors.map((x) => (
            <Box key={x._id} sx={{ display: "flex", alignItems: "center" }}>
              {role === "student" && (
                <>
                  <CircleIcon sx={{ height: "10px" }} />
                </>
              )}
              {role === "educator" && (
                <>
                  <IconButton onClick={() => leaveClassroom(x._id)}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </>
              )}
              <Typography variant="body1">{x.name}</Typography>
            </Box>
          ))}
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography variant="h6">Students</Typography>
          {students.map((x) => (
            <Box key={x._id} sx={{ display: "flex", alignItems: "center" }}>
              {role === "student" && (
                <>
                  <CircleIcon sx={{ height: "10px" }} />
                </>
              )}
              {role === "educator" && (
                <>
                  <IconButton onClick={() => leaveClassroom(x._id)}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </>
              )}
              <Typography variant="body1">
                {x.name} - {x.z_id}
              </Typography>
            </Box>
          ))}
        </Box>
      </Paper>
    </Box>
  );
};

export default MembersTabPanel;
