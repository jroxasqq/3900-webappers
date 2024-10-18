import { useState } from "react";
import { MenuItem, Typography } from "@mui/material";

const SidebarTextItem = ({
  title,
  selected,
  setSelected
}: {
  title: string,
  selected: string,
  setSelected: Function
}) => {
  return (
    <>
      <MenuItem
        sx={{
          backgroundColor: (title === selected) ? 'lightgray' : 'white',
          padding: '0.8em 1.5em'
        }}
        onClick={() => setSelected(title)}
      >
        <Typography noWrap>{title}</Typography>
      </MenuItem>
      <hr />
    </>
  )
}

export default SidebarTextItem;