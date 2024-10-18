import { useState } from 'react';
import { Button, MenuItem, Typography } from "@mui/material";
import { Close, Remove } from "@mui/icons-material";

const SidebarTextItem = ({
  title,
  selected,
  setSelected,
  titles,
  setTitles,
  role = 'student'
}: {
  title: string,
  selected: string,
  setSelected: Function,
  titles?: string[],
  setTitles?: Function,
  role?: string
}) => {
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemoveButton = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (isRemoving && titles && setTitles) {
      setTitles(titles.filter((t: string) => t !== title));
      setIsRemoving(false);
    } else {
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