import { SectionHotspot } from "@/types";
import { Box, Button, Input, Typography } from "@mui/material"
import React, { useEffect, useRef } from "react";
import { useState } from "react";
import ImageMapper, { Map } from 'react-img-mapper';
import { v4 as uuidv4 } from 'uuid';

const HotSpotSection: React.FC<{
  sectionContent: SectionHotspot,
  setSectionContent: Function,
}> = ({
  sectionContent,
  setSectionContent,
}) => {
  const [map, setMap] = useState<Map>(
    {
      name: 'answer_map',
      areas:
      [
        {
          "id": uuidv4(),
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

  // load in existing map if it exists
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

  const [selected, setSelected] = useState<string|null>(null);

  const getSelected = () => {
    return map.areas.find(a => a.id === selected);
  }

  const addRegion = () => {
    const newRegion = {
      "id": uuidv4(),
      "shape": "poly",
      "preFillColor": "#ea0b3ccc",
      "strokeColor": "#ea0b3c",
      "coords": [],
    }
    map.areas.push(newRegion);
    setMap({...map});
    setSelected(newRegion.id);
  }

  // add a point to the selected region
  const addCoord = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const region = getSelected();
    if (region) {
      region.coords = region.coords.concat([
        (e.clientX - rect.left)/rect.width * img.width,
        (e.clientY - rect.top)/rect.height * img.height
      ]);
      setMap({...map});
    }
  }

  // delete region
  const deleteRegion = () => {
    const region = getSelected();
    if (map && region) {
      region.coords = [];
      setMap({...map});
    }
  }




  function setAnswer(event: React.MouseEvent<HTMLButtonElement>): void {
    throw new Error("Function not implemented.");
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
          <Typography variant="h6">Click to add points to the answer area.</Typography>
          <Button onClick={addRegion}>Add Region</Button>
          <Button onClick={setAnswer}>Set as answer</Button>
          <Button onClick={deleteRegion}>Delete Region</Button>
          <Box ref={containerRef} style={{ width: '100%', minWidth: 500, height: height, maxHeight: '60vh' }}>
            <ImageMapper
              src={imageURL}
              map={map}
              responsive={true}
              parentWidth={width}
              rerenderProps={['map']}
              onImageClick={addCoord}
              onClick={(a) => setSelected(a.id ?? null)}
              active={false}
            />
          </Box>
        </>
      }
    </>
    )
  }

export default HotSpotSection;