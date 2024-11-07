import React from "react";
import {
  Modal,
  Box,
  Typography,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
} from "@mui/material";
import SportsScoreIcon from "@mui/icons-material/SportsScore";

interface CompletionModelProps {
  open: boolean;
  onClose: () => void;
}

const CompletionModal: React.FC<CompletionModelProps> = ({ open, onClose }) => {
  const handleClick = () => {
    onClose();
    // router.push(`/student/classroom/${params.classroomid}/`);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      sx={{
        position: "absolute",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxShadow: 24,
      }}
    >
      <Box
        sx={{
          width: "40vw",
          height: "32vh",
          minHeight: "5em",
          minWidth: "40vh",
          py: "1em",

          backgroundColor: "#4BC745",
          borderRadius: "0.5em",
          overflow: "hidden",
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          boxShadow: "0 0 10px black",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            px: "2em",
            mb: "1em",
          }}
        >
          <SportsScoreIcon
            fontSize="large"
            sx={{ color: "white", mr: "10vpx" }}
          />
          <Typography variant="h5" sx={{ color: "white" }}>
            Congratulations
          </Typography>
        </Box>
        <Box
          sx={{
            padding: "1rem 2.5rem",
            flexGrow: 1,
            backgroundColor: "white",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography>{`You've completed Tutorial TUTORIAL NAME!`}</Typography>

          <Box sx={{ my: "10px" }}>
            <Typography>Your Results:</Typography>
            <TableContainer>
              <Table sx={{ minWidth: "70%" }}>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold" }}>Questions</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Time</TableCell>
                    <TableCell
                      sx={{ fontWeight: "bold" }}
                    >{`Final Score (%)`}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>Correct</TableCell>
                    <TableCell>Total</TableCell>
                    <TableCell>Time</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
          <Button
            variant="contained"
            sx={{ backgroundColor: "#4BC745", width: "100%" }}
            onClick={handleClick}
          >
            Finish Tutorial
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default CompletionModal;
