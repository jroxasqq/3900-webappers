import { Divider, MenuItem, Typography } from "@mui/material";

const SidebarTextItem = ({
  text,
  selected,
  setSelected
}: {
  text: string,
  selected: string,
  setSelected: Function
}) => {
  return (
    <>
      <MenuItem
        sx={{
          backgroundColor: (text === selected) ? 'lightgray' : 'white',
          padding: '0.8em 1.5em'
        }}
        onClick={() => setSelected(text)}
      >
        <Typography noWrap>{text}</Typography>
      </MenuItem>
      <hr />
    </>
  )
}

export default SidebarTextItem;