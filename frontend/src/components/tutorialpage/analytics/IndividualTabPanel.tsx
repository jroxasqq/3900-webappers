import { Box, Paper } from "@mui/material";
import {
  DataGrid,
  GridColDef,
  GridRowId,
  GridToolbarColumnsButton,
  GridToolbarContainer,
  GridToolbarDensitySelector,
  GridToolbarExport,
  GridToolbarFilterButton
} from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import IndividualSubmission from "./IndividualSubmission";
import { UserStats } from "@/types";
import axios from "axios";
import config from "@/src/config.json";
import { formatMinutesSeconds } from "@/src/helpers/dateHelpers";
import { usePathname } from "next/navigation";

const style = {
  width: "80vw",
  marginTop: 1,
  padding: 4,
  display: "flex",
  flexDirection: "column",
  gap: 3,
};

const Toolbar = () => {
  return (
    <GridToolbarContainer>
      <GridToolbarColumnsButton />
      <GridToolbarFilterButton />
      <GridToolbarDensitySelector
        slotProps={{ tooltip: { title: 'Change density' } }}
      />
      <Box sx={{ flexGrow: 1 }} />
      <GridToolbarExport
        slotProps={{
          tooltip: { title: 'Export data' },
        }}
        csvOptions={{
          fileName: 'individual_data',
        }}
      />
    </GridToolbarContainer>
    )
}

/**
 * A tab panel for displaying tutorial analytics for individual students
 */
const IndividualTabPanel: React.FC<{
  tutorialId: string;
}> = ({ tutorialId }) => {
  const [selectedId, setSelectedId] = useState<GridRowId>("");
  const [rows, setRows] = useState<UserStats[]>([]);
  const [loading, setLoading] = useState(true);
  const pathnameList = usePathname().split("/");

  const formatString = (str: string) => {
    str = str.split("_").join(" ");
    return String(str).charAt(0).toUpperCase() + String(str).slice(1);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const classroomId = pathnameList[pathnameList.indexOf("classroom") + 1];

        const res = await axios.get(
          `${config.BASE_URL}/api/classroom/${classroomId}/tutorial/${tutorialId}/data?view=individual`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        let data = [];
        for (const student of res.data) {
          const newRow = {
            id: student.user_id,
            name: student.name,
            zid: student.z_id,
            progress_status: formatString(student.state),
            score: `${student.score}%`,
            time: formatMinutesSeconds(student.total_time_taken),
          };
          data.push(newRow);
          setRows([...data]);
          setLoading(false);
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  const columns: GridColDef[] = [
    { field: "id", headerName: "id" },
    { field: "name", headerName: "Name", flex: 1 },
    { field: "zid", headerName: "zID", flex: 0.8 },
    { field: "progress_status", headerName: "Status", flex: 0.6 },
    { field: "score", headerName: "Score", flex: 0.5 },
    { field: "time", headerName: "Time", flex: 0.5 },
  ];

  const paginationModel = { page: 0, pageSize: 10 };

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      {selectedId ? (
        <IndividualSubmission
          student={rows.find((s) => s.id === selectedId) as UserStats}
          back={() => setSelectedId("")}
          tutorialId={tutorialId}
        />
      ) : (
        <Paper sx={style}>
          <DataGrid
            slots={{ toolbar: Toolbar }}
            rows={rows}
            loading={loading}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[5, 10, 15, 20]}
            sx={{ border: 0 }}
            onRowClick={(e) => setSelectedId(e.id)}
            columnVisibilityModel={{
              id: false,
            }}
          />
        </Paper>
      )}
    </Box>
  );
};

export default IndividualTabPanel;
