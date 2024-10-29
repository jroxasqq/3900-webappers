import { Box, Paper, Tab, Tabs, Typography } from "@mui/material"
import { useState } from "react";

const IndividualTabPanel = () => {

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
        <Typography variant="h5">
          {/* TO DO: add number of responses */}
          Individual
        </Typography>
      </Paper>
    </Box>
  )
}

export default IndividualTabPanel;