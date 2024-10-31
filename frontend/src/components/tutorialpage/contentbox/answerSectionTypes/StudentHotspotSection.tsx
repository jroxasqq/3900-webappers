"use client";

import { Hotspot, HotspotRequest, MCQ, MCQRequest } from "@/types";
import { Box, Button, Typography } from "@mui/material";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import ImageMapper, { CustomArea, Map } from "react-img-mapper";

const MARKER_WIDTH = 10;

interface StudentHotspotSectionProps {
  currSection: Hotspot;
  setResponseData: Function;
}

export const StudentHotspotSection: React.FC<StudentHotspotSectionProps> = ({
  currSection,
  setResponseData,
}) => {
  // responsive rendering of image mapper
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [questionMap, setQuestionMap] = useState<Map|null>(null);
  const img = new Image();
  img.src = currSection.image_url;
  img.onload = () => {
    if (containerRef.current) {
      setHeight(img.height/img.width * containerRef.current['offsetWidth']);
    } else {
      setHeight(img.height/img.width * width);
    }
  };

  useEffect(() => {
    currSection.map.areas[0].preFillColor = "#00000000";
    currSection.map.areas[0].strokeColor = "#00000000";
    setQuestionMap(currSection.map);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      console.log(containerRef)
      let containerWidth = containerRef.current['offsetWidth'];
      let containerHeight= containerRef.current['offsetHeight'];
      if (containerWidth/containerHeight !== img.width/img.height) {
        console.log(img.width, img.height, containerHeight, containerWidth)
        setWidth(img.width/img.height * containerHeight);
      } else {
        setWidth(containerWidth);
      }
    }
  }, [containerRef.current, questionMap, width, height, img.src]);

  useEffect(() => {
    console.log(height, width);
  }, [height, width]);

  const [markerX, setMarkerX] = useState<number|null>(null);
  const [markerY, setMarkerY] = useState<number|null>(null);
  const [correct, setCorrect] = useState<boolean>(false);

  const addMarker = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMarkerX((e.clientX - rect.left - (MARKER_WIDTH / 2)));
    setMarkerY((e.clientY - rect.top - (MARKER_WIDTH / 2)));
  }

  const markIncorrect = (e: React.MouseEvent<HTMLElement>) => {
    setCorrect(false);
    addMarker(e);
  }

  const checkAnswer = (area: CustomArea, _: number, e: React.MouseEvent<HTMLElement>) => {
    if (area.id === currSection.map.areas[0].id) {
      setCorrect(true);
    } else {
      setCorrect(false);
    }
    addMarker(e);
  }

  const handleConsoleLog = () => {
    console.log("Correct:", correct);
  };

  useEffect(() => {
    const responseData: HotspotRequest = {
      time_taken: 0, // TODO: fix
      correct,
      attempt: 1, // TODO: fix
    };
    setResponseData(responseData);
    console.log(responseData);
  }, [markerX, markerY])

  return (
    <>
      <Typography sx={{ fontWeight: "bold", my: "10px" }}>
        {currSection.question}
      </Typography>
      <Typography variant="body1">
        Click on the image to mark your answer.
      </Typography>

      {/* Hotspot Image */}
      { questionMap &&
        <Box ref={containerRef} style={{ width: '100%', minWidth: 500, height: height, maxHeight: '60vh', position: 'relative' }}>
          {(markerX && markerY) &&
            <Box style={{ width: MARKER_WIDTH, height: MARKER_WIDTH, borderRadius: '50%', backgroundColor: 'red', position: 'absolute', top: markerY, left: markerX, zIndex: 10000}} />
          }
          <ImageMapper
            src={currSection.image_url}
            map={questionMap}
            responsive={true}
            parentWidth={width}
            rerenderProps={['map']}
            onImageClick={markIncorrect}
            onClick={checkAnswer}
            active={false}
          />
        </Box>
      }
      <Button onClick={handleConsoleLog}>Console Log!</Button>
    </>
  );
};
