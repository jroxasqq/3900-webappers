import { useState } from 'react';
import { Button, MenuItem, Typography } from "@mui/material";
import { Close, Remove } from "@mui/icons-material";

import { SectionsData } from '@/types';

const SidebarTextItem = ({
  title,
  selected,
  setSelected,
  titles,
  setTitles,
  sectionsData,
  setSectionsData,
  role = 'student'
}: {
  title: string,
  selected: string,
  setSelected: Function,
  titles?: string[],
  setTitles?: Function,
  sectionsData?: SectionsData,
  setSectionsData?: Function,
  role?: string
}) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemoveButton = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (isRemoving && titles && setTitles) {
      setTitles(titles.filter((t: string) => t !== title));
      setIsRemoving(false);

      // Remove section from sectionsData.
      if (sectionsData && setSectionsData)
        setSectionsData(Object.fromEntries(
          Object.entries(sectionsData).filter(([sectionTitle]) => sectionTitle !== title))
        );
    } else {
      // The remove button is first set to '-' then after one click it's changed to 'x'.
      // This is done so user doesn't accidently remove a section.
      setIsRemoving(true);
    }
  }

  return (
    <>
      <MenuItem
        sx={{
          backgroundColor: (title === selected) ? 'lightgray' : 'white',
          padding: '0.8em 0 0.8em 1.5em',
          justifyContent: 'space-between'
        }}
        onClick={() => setSelected(title)}
      >
        <Typography noWrap>{title}</Typography>
        {role === 'educator'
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