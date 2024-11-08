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
import { useRouter } from "next/navigation";

import SportsScoreIcon from "@mui/icons-material/SportsScore";
import { ID, ResponseSummary } from "@/types";
import { formatMinutesSeconds } from "@/src/helpers/dateHelpers";

interface CompletionModelProps {
  open: boolean;
  onClose: () => void;
  response: ResponseSummary;
  classroomid: ID;
}

/**
 * A modal that appears at the end of a tutorial to give the student
 * a summary of thier performance.
 * @param {open} - boolean to open modal
 * @param {onClose} - function to close modal
 * @param {response} - information to render
 * @param {classroomid} - classroom id
 * @returns
 */
const CompletionModal: React.FC<CompletionModelProps> = ({
  open,
  onClose,
  response,
  classroomid,
}) => {
  const router = useRouter();

  const handleClick = () => {
    onClose();
    router.push(`/student/classroom/${classroomid}/`);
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
          <Typography>
            {`You've completed tutorial `}
            <strong>{response.title}</strong>
            {`!`}
          </Typography>

          <Box sx={{ my: "10px" }}>
            <Typography>
              <strong>Your Results:</strong>
            </Typography>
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
                    <TableCell>{`${response.correct}/${response.questionAmount}`}</TableCell>
                    <TableCell>{`${formatMinutesSeconds(
                      response.timeTaken
                    )}`}</TableCell>
                    <TableCell>{`${parseFloat(
                      (
                        (response.correct / response.questionAmount) *
                        100
                      ).toFixed(2)
                    )}%`}</TableCell>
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
