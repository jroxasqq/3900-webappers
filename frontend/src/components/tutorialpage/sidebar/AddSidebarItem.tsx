import { MenuItem } from "@mui/material";

const AddSidebarItem = ({
  titles,
  setTitles
}: {
  titles: string[]
  setTitles: Function
}) => {
  const handleClick = () => {
    let name = 'Untitled Section';

    // Find unique name for the new section.
    let counter = 1;
    while (true) {
      if (titles.includes(`${name} ${counter}`))
        counter++
      else
        break
    }

    setTitles([...titles, `${name} ${counter}`]);
  }

  return (
    <>
      <MenuItem
        sx={{
          backgroundColor: 'gray',
          padding: '0.8em 1.5em',
          justifyContent: 'center'
        }}
        onClick={handleClick}
      >
        + Add Section
      </MenuItem>
      <hr />
    </>
  )
}

export default AddSidebarItem;