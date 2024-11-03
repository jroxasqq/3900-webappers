import { Box, Paper, Typography } from "@mui/material"
import ReactEcharts from "echarts-for-react"; 
import { graphic } from 'echarts';
import { useEffect } from "react";
import axios from "axios";
import config from "@/src/config.json";

const style = {
  width: "80vw",
  marginTop: 1,
  padding: 4,
  display: "flex",
  flexDirection: "column",
};

const SummaryTabPanel: React.FC<{
  tutorialId: string,
}> = ({
  tutorialId
}) => {
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
    
        const res = await axios.get(`${config.BASE_URL}/api/data/tutorial/${tutorialId}/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log(res.data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  }, []);

  const option = {
    color: new graphic.LinearGradient(0, 0, 1, 0, [
      {
        offset: 0,
        color: '#3235FF'
      },
      {
        offset: 1,
        color: '#8D5DD7'
      }
    ]),
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter(params: ({ value: number })[]) {
        return `${params[0].value}%`;
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      boundaryGap: [0, 0.01],
      min: 0,
      max: 100,
    },
    yAxis: {
      type: 'category',
      data: ['1.1 Elements', '1.2 Atomic Structure', '1.3 Isotopes', '1.4 Compounds', '1.5 Chemical Reactions', '1.6 Measurement'],
      inverse: true,
    },
    series: [
      {
        type: 'bar',
        data: [32, 53, 10, 30, 15, 25],
        label: {
          show: true,
          position: 'right',
          formatter(params: { data: number }) {
            return `${params.data}%`;
          }
        }
      },
    ]
  };

  return (
    <Box sx={{ display: "flex", flexDirection: 'column', alignItems: "center" }}>
      <Paper sx={style}>
        <Typography variant="h5">
          Percentage of students answering questions correctly
        </Typography>
        <ReactEcharts option={option} />
      </Paper>
      <Paper sx={style}>
        <Typography variant="h5">
          Percentage of students answering questions correctly
        </Typography>
        <ReactEcharts option={option} />
      </Paper>
      <Paper sx={style}>
        <Typography variant="h5">
          Percentage of students answering questions correctly
        </Typography>
        <ReactEcharts option={option} />
      </Paper>
    </Box>
  )
}

export default SummaryTabPanel;