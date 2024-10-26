import { useState } from 'react';
import { Button, MenuItem, Typography } from "@mui/material";
import { Close, Remove } from "@mui/icons-material";
import axios from 'axios';

import { SectionsData } from '@/types';
import config from '@/src/config.json';
import { fetchContent } from '@/src/fetchHelpers';

const SidebarTextItem = ({
  tutorialId,
  title,
  selected,
  setSelected,
  titles,
  setTitles,
  sectionsData,
  setSectionsData,
  role = 'student'
}: {
  tutorialId?: string,
  title: string,
  selected: string,
  setSelected: Function,
  titles?: string[],
  setTitles?: Function,
  sectionsData?: SectionsData,
  setSectionsData?: Function
  role?: string
}) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemoveButton = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (isRemoving && titles && setTitles) {
      try {
        const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

        let contentId = sectionsData ? Object.keys(sectionsData).find(id => sectionsData[id].sectionTitle === title) : '';

        // Remove item in the backend.
        axios.delete(`${config.BASE_URL}/api/tutorial/${tutorialId}/content/${contentId}`, auth);

        if (tutorialId && setSectionsData)
          fetchContent(tutorialId, setSectionsData);

        setIsRemoving(false);
        setSelected("");
      } catch (error) {
        console.log(error);
      }
    } else {
      // The remove button is first set to '-' then after one click it's changed to 'x'.
      // This is done so user doesn't accidently remove a section.
      setIsRemoving(true);
    }
  }

  const getContentId = (title: string) => {
    if (sectionsData)
      for (const id of Object.keys(sectionsData))
        if (sectionsData[id].sectionTitle === title)
          setSelected(id);
  }

  return (
    <>
      <MenuItem
        sx={{
          backgroundColor: (title === selected) ? 'lightgray' : 'white',
          padding: '0.8em 0 0.8em 1.5em',
          justifyContent: 'space-between'
        }}
        onClick={() => getContentId(title)}
      >
        <Typography noWrap>{title}</Typography>
        {(role === 'educator' && titles && titles.length > 1)
          ? < Button
            onClick={handleRemoveButton}
          >
            {isRemoving ? <Close /> : <Remove />}
          </Button>
          : <></>}
      </MenuItem >
      <hr />
    </>
  )
}

export default SidebarTextItem;