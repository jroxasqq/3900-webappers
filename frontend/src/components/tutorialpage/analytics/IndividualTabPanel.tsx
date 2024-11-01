import { Box, Paper, Tab, Tabs, Typography } from "@mui/material";
import { DataGrid, GridColDef, GridRowId, GridToolbar } from '@mui/x-data-grid';
import { useState } from "react";
import IndividualSubmission from "./IndividualSubmission";
import { Tutorial, UserStats } from "@/types";

const style = {
  width: "80vw",
  marginTop: 1,
  padding: 4,
  display: "flex",
  flexDirection: "column",
  gap: 3,
};

const IndividualTabPanel: React.FC<{
  tutorialId: string,
}> = ({ tutorialId }) => {
  const [selectedId, setSelectedId] = useState<GridRowId>("");

  const columns: GridColDef[] = [
    { field: 'name', headerName: 'Name', flex: 1 },
    { field: 'id', headerName: 'zID', flex: 0.8 },
    { field: 'progress_status', headerName: 'Status', flex: 0.6  },
    { field: 'score', headerName: 'Score', flex: 0.5 },
    { field: 'time', headerName: 'Time', flex: 0.5  },
  ];

  const rows: UserStats[] = [
    { id: "1", name: "Firstname Lastname", zid: 'z1234560', progress_status: 'Complete', score: '100%', time: '32:21' },
    { id: "2", name: "Firstname Lastname", zid: 'z1234561', progress_status: 'Incomplete', score: '100%', time: '18:21' },
    { id: "3", name: "Firstname Lastname", zid: 'z1234562', progress_status: 'Complete', score: '100%', time: '29:21' },
    { id: "4", name: "Firstname Lastname", zid: 'z1234563', progress_status: 'Incomplete', score: '100%', time: '41:08' },
    { id: "5", name: "Firstname Lastname", zid: 'z1234564', progress_status: 'Incomplete', score: '100%', time: '46:59' },
    { id: "6", name: "Firstname Lastname", zid: 'z1234565', progress_status: 'Incomplete', score: '100%', time: '32:21' },
    { id: "7", name: "Firstname Lastname", zid: 'z1234566', progress_status: 'Complete', score: '100%', time: '12:21' },
    { id: "8", name: "Firstname Lastname", zid: 'z1234567', progress_status: 'Complete', score: '100%', time: '32:22' },
    { id: "9", name: "Firstname Lastname", zid: 'z1234568', progress_status: 'Complete', score: '100%', time: '62:25' },
    { id: "10", name: "Firstname Lastname", zid: 'z1234569', progress_status: 'Complete', score: '100%', time: '22:26' },
    { id: "11", name: "Firstname Lastname", zid: 'z1234580', progress_status: 'Complete', score: '100%', time: '10:41' },
    { id: "12", name: "Firstname Lastname", zid: 'z1234581', progress_status: 'Complete', score: '100%', time: '38:23' },
    { id: "13", name: "Firstname Lastname", zid: 'z1234582', progress_status: 'Complete', score: '100%', time: '37:28' },
    { id: "14", name: "Firstname Lastname", zid: 'z1234583', progress_status: 'Complete', score: '100%', time: '34:21' },
  ];

  const paginationModel = { page: 0, pageSize: 10 };


  return (
    <Box sx={{ display: "flex", flexDirection: 'column', alignItems: "center" }}>
      <Paper sx={style}>
        <Typography variant="h5">
          Individual
        </Typography>
      </Paper>
        { selectedId ?
          <IndividualSubmission
            student={rows.find(s => s.id === selectedId) as UserStats}
            back={() => setSelectedId("")}
            tutorialId={tutorialId}
          />
          :
          <Paper sx={style}>
            <DataGrid
              slots={{ toolbar: GridToolbar }}
              rows={rows}
              columns={columns}
              initialState={{ pagination: { paginationModel } }}
              pageSizeOptions={[5, 10, 15, 20]}
              sx={{ border: 0 }}
              onRowSelectionModelChange={(selected) => setSelectedId(selected[0] ?? "")}
              rowSelectionModel={[selectedId]}
            />
          </Paper>
        }
    </Box>
  )
}

export default IndividualTabPanel;