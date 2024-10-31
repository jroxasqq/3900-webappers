import { SectionHotspot } from "@/types";
import { Box, Button, Input, TextField, Typography } from "@mui/material"
import React, { createRef, useEffect, useRef } from "react";
import { useState } from "react";
import ImageMapper, { CustomArea, Map, MapAreas } from 'react-img-mapper';

const markerWidth = 10;

const HotSpotSection: React.FC<{
  sectionContent: SectionHotspot,
  setSectionContent: Function,
}> = ({
  sectionContent,
  setSectionContent,
}) => {
  // const useMousePosition = () => {
  //   const [
  //     mousePosition,
  //     setMousePosition
  //   ] = React.useState({ x: null, y: null });
  //   React.useEffect(() => {
  //     const updateMousePosition = ev => {
  //       setMousePosition({ x: ev.clientX, y: ev.clientY });
  //     };
  //     window.addEventListener('mousemove', updateMousePosition);
  //     return () => {
  //       window.removeEventListener('mousemove', updateMousePosition);
  //     };
  //   }, []);
  //   return mousePosition;
  // };

  // const mousePosition = useMousePosition();

  // useEffect(() => {
  //   // console.log(mousePosition);
  // }, [mousePosition]);


  const [map, setMap] = useState<Map>(
    {
      name: 'answer_map',
      areas:
      [
        {
          "id": "answer",
          "shape": "poly",
          "preFillColor": "#ea0b3ccc",
          "strokeColor": "#ea0b3c",
          "coords": [],
        },
      ],
    }
  );
  const [question, setQuestion] = useState(sectionContent.question ?? "");
  const [imageURL, setImageURL] = useState(sectionContent.image_url ?? "");

  useEffect(() => {
    if (Object.hasOwn(sectionContent, 'map') && JSON.stringify(sectionContent.map) !== JSON.stringify(map)) {
      setMap(JSON.parse(JSON.stringify(sectionContent.map)));
      map.areas[0].coords = [...sectionContent.map.areas[0].coords];
      setMap(map);
    }
  }, [sectionContent]);

  useEffect(() => {
    setSectionContent({ question, image_url: imageURL, map: {...map} })
  }, [map, imageURL, question]);

  useEffect(() => {
    console.log(map.areas[0].coords);
  }, [map]);

    // responsive rendering of image mapper
    const containerRef = useRef(null);
    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);
    const [imageError, setImageError] = useState(false);
    const img = new Image();
    img.src = imageURL;

    useEffect(() => {
      img.src = imageURL;
      if (containerRef.current) {
        let width = containerRef.current['offsetWidth']
        if (width/containerRef.current['offsetHeight'] !== img.width/img.height) {
          setWidth(img.width/img.height * containerRef.current['offsetHeight']);
        } else {
          setWidth(width);
        }
      }
      img.onload = () => {
        setImageError(false)
        if (containerRef.current) {
          setHeight(img.height/img.width * containerRef.current['offsetWidth']);
        } else {
          setHeight(img.height/img.width * width);
        }
      };
      img.onerror = () => {
        if (imageURL) {
          setImageError(true);
        }
      };
    }, [containerRef, width, height, img.src, imageURL]);

    const addCoord = (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
        map.areas[0].coords = map.areas[0].coords.concat([
          (e.clientX - rect.left)/rect.width * img.width,
          (e.clientY - rect.top)/rect.height * img.height
        ]);
        setMap({...map});
    }

    const clearArea = () => {
      if (map) {
        map.areas[0].coords = [];
        setMap({...map});
      }
    }

    return (
      <>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Input
            sx={{
              width: '100%',
              fontSize: '1em',
            }}
            placeholder='Type the question here'
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <Input
            sx={{
              width: '100%',
              fontSize: '1em',
            }}
            placeholder="ImageURL"
            value={imageURL}
            onChange={(e) => setImageURL(e.target.value)}
          />
          </Box>
        {imageError && <Typography color='error'>Please enter a valid image address</Typography>}
        {(imageURL && !imageError) &&
          <>
            <Button onClick={clearArea}>Clear Area</Button>
            <Typography variant="h6">Click to add points to the answer area.</Typography>
            <Box ref={containerRef} style={{ width: '100%', minWidth: 500, height: height, maxHeight: '60vh' }}>
              <ImageMapper
                src={imageURL}
                map={map}
                responsive={true}
                parentWidth={width}
                rerenderProps={['map']}
                onImageClick={addCoord}
                active={false}
              />
            </Box>
          </>
        }
      </>
        
      // </>
    )
  }

export default HotSpotSection;