import { Box, Button, Menu, MenuItem } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { useState } from "react";

/**
 * A buttons for adding an image or video to the text editor
 */
const AddSectionButton = () => {
    const [menu, setMenu] = useState<null | HTMLElement>(null);
    const open = Boolean(menu);
    const openMenu = (event: React.MouseEvent<HTMLElement>) => {
      event.stopPropagation();
      setMenu(event.currentTarget);
    };
    const closeMenu = () => {
      setMenu(null);
    };

    return (
        <Box>
          <Button variant='outlined' onClick={openMenu}>
            <AddIcon />
            Add Section
          </Button>
          <Menu
            anchorEl={menu}
            open={open}
            onClose={closeMenu}
            anchorOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "left",
            }}
          >
            <MenuItem onClick={() => {}}>Text or Image</MenuItem>
            <MenuItem onClick={() => {}}>Video</MenuItem>
          </Menu>
        </Box>
    )
}

export default AddSectionButton;