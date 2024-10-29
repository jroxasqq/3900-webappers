import { BarChart, BarPlot } from '@mui/x-charts/BarChart';
import { Box, Paper, Tab, Tabs, Typography } from "@mui/material"
import { ResponsiveChartContainer } from '@mui/x-charts/ResponsiveChartContainer';
import { useState } from "react";
import { ChartsXAxis, ChartsYAxis } from '@mui/x-charts';

const SummaryTabPanel = () => {
  const stats = [
    {
      title: "Percentage of students answering questions correctly",
      dataset: [
        {
          percentage: 25,
          question: "Question 1"
        },
        {
          percentage: 15,
          question: "Question 2"
        },
        {
          percentage: 30,
          question: "Question 3"
        },
        {
          percentage: 10,
          question: "Question 4"
        },
        {
          percentage: 53,
          question: "Question 5"
        },        {
          percentage: 32,
          question: "Question 6"
        }
      ]
    }
  ]

  function valueFormatter(value: number | null) {
    return `${value}%`;
  }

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
        <>
          <Typography variant="h5">
            {/* TO DO: add number of responses */}
            {stats[0].title}
          </Typography>
          <ResponsiveChartContainer
            dataset={stats[0].dataset}
            series={[
              {
                type: "bar",
                dataKey: "percentage",
                valueFormatter,
                layout: "horizontal"
              },
            ]}
            yAxis={[{ scaleType: 'band', dataKey: 'question' }]}
            height={300}
            xAxis={[{ label: 'Students answering correctly(%)', position: 'bottom', data: Array.from(Array(100).keys()) }]}
          >
            <BarPlot />
            <ChartsYAxis />
            <ChartsXAxis label="Students answering correctly(%)" position="bottom" />
          </ResponsiveChartContainer>
        </>
      </Paper>
    </Box>
  )
}

export default SummaryTabPanel;