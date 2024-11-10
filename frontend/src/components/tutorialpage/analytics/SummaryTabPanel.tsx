import { Box, Button, Paper, Typography } from "@mui/material";
import ReactEcharts from "echarts-for-react";
import { graphic } from "echarts";
import { useEffect, useState } from "react";
import axios from "axios";
import config from "@/src/config.json";
import { formatMinutesSeconds } from "@/src/helpers/dateHelpers";
import { SummaryStats, SummaryStatsCsv } from "@/types";
import DownloadIcon from "@mui/icons-material/Download";
import { convertArrayToCSV } from "convert-array-to-csv";
import { usePathname } from "next/navigation";

const style = {
  width: "80vw",
  marginTop: 1,
  padding: 4,
  display: "flex",
  flexDirection: "column",
};

/**
 * A tab panel for displaying tutorial analytics for each question
 */
const SummaryTabPanel: React.FC<{
  tutorialId: string;
}> = ({ tutorialId }) => {
  const percentageFormatter = (value: number) => {
    return `${value}%`;
  };

  const graphTitles = [
    "Percentage of students answering question correctly",
    "Average time taken per question",
    "Percentage of students receiving each question",
  ];
  const formatters = [
    percentageFormatter,
    formatMinutesSeconds,
    percentageFormatter,
  ];
  const [questionTitles, setQuestionTitles] = useState<string[]>([]);
  const [data, setData] = useState<number[][]>([[], [], []]);
  const [graphOptions, setGraphOptions] = useState<object[]>([]);
  const [csvData, setCsvData] = useState<SummaryStatsCsv[]>([]);
  const pathnameList = usePathname().split("/");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const classroomId = pathnameList[pathnameList.indexOf("classroom") + 1];

        const res = await axios.get(
          `${config.BASE_URL}/api/classroom/${classroomId}/tutorial/${tutorialId}/data?view=summary`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const fetchedQuestionTitles = [];
        const fetchedData: number[][] = [[], [], []];
        for (const questionData of res.data) {
          fetchedQuestionTitles.push(questionData.title);
          fetchedData[0].push(questionData.correct_response_percentage);
          fetchedData[1].push(questionData.average_time_taken);
          fetchedData[2].push(questionData.attempt_percentage);
        }

        setCsvData([
          ...res.data.map(
            ({
              title,
              percentage,
              average_time_taken,
              total_responses,
            }: SummaryStats) => ({
              Title: title,
              "Percentage Correct": percentage,
              "Average Time Taken": average_time_taken,
              "Percentage Given": total_responses,
            })
          ),
        ]);

        setData([...fetchedData]);
        setQuestionTitles([...fetchedQuestionTitles]);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, [tutorialId]);

  useEffect(() => {
    setGraphOptions(
      graphTitles.map((_, index) => {
        return {
          color: new graphic.LinearGradient(0, 0, 1, 0, [
            {
              offset: 0,
              color: "#3235FF",
            },
            {
              offset: 1,
              color: "#8D5DD7",
            },
          ]),
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "shadow",
            },
            formatter(params: { value: number }[]) {
              return formatters[index](params[0].value);
            },
          },
          grid: {
            left: "3%",
            right: "4%",
            bottom: "3%",
            containLabel: true,
          },
          xAxis: {
            type: "value",
            boundaryGap: [0, 0.01],
            min: index !== 1 ? 0 : null,
            max: index !== 1 ? 100 : null,
            axisLabel: {
              formatter: formatters[index],
            },
          },
          yAxis: {
            type: "category",
            data: questionTitles,
            inverse: true,
          },
          series: [
            {
              type: "bar",
              data: data[index],
              label: {
                show: true,
                position: "right",
                formatter(params: { data: number }) {
                  return formatters[index](params.data);
                },
              },
            },
          ],
        };
      })
    );
  }, [questionTitles, data]);

  const downloadCSV = (): void => {
    if (csvData.length === 0) return;
    const csv = convertArrayToCSV(csvData);

    const element = document.createElement("a");
    const file = new Blob([csv], { type: "text/csv;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = "summary_data.csv";
    document.body.appendChild(element);
    element.click();
  };

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <Paper sx={style}>
        <Button startIcon={<DownloadIcon />} onClick={downloadCSV}>
          Download Graphs as CSV
        </Button>
      </Paper>
      {graphTitles.length === graphOptions.length &&
        graphTitles.map((title, index) => (
          <Paper key={index} sx={style}>
            <Typography variant="h6">{title}</Typography>
            <ReactEcharts option={graphOptions[index]} />
          </Paper>
        ))}
    </Box>
  );
};

export default SummaryTabPanel;
