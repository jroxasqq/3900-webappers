import { Box, Button, Menu, MenuItem } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { useState } from "react";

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
            id="demo-positioned-menu"
            aria-labelledby="demo-positioned-button"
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