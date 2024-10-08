"use client";
import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import NavbarLogo from "./NavbarLogo";
import LogoutIcon from "@mui/icons-material/Logout";
import AddIcon from "@mui/icons-material/Add";
import { deepPurple } from "@mui/material/colors";
import axios from "axios";
import config from "@/src/config.json";
import { useRouter } from "next/navigation";

const Navbar: React.FC<{
  openPlusModal: () => void;
  headerText?: string;
}> = ({ openPlusModal, headerText }) => {
  const router = useRouter();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [user, setUser] = useState({
    user_id: "",
    name: "",
    email: "",
    role: "",
  });

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    // fetch user info for modal
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");

        const res = await axios.get(`${config.BASE_URL}/api/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `${config.BASE_URL}/api/auth/logout`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Remove token and userId value.
      localStorage.removeItem("token");
      localStorage.removeItem("userId");

      // Redirect to login page.
      router.push(`/login`);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{ px: "30px", bgcolor: "#ffffff", pt: 1, pb: 1 }}
        elevation={0}
      >
        <Toolbar sx={{ justifyContent: "space-between" }} disableGutters>
          <NavbarLogo text={headerText} role={user.role} />
          <Box sx={{ display: "flex" }}>
            <IconButton
              aria-label="account of current user"
              onClick={openPlusModal}
              sx={{ color: "light-grey" }}
            >
              <AddIcon fontSize="large" />
            </IconButton>
            <div>
              <IconButton
                size="small"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu}
                sx={{ color: "#000000" }}
              >
                <Avatar sx={{ bgcolor: deepPurple[500] }}>
                  {user.name[0]}
                </Avatar>
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "right",
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={handleClose}>
                  <Box sx={{ display: "flex" }}>
                    <Avatar sx={{ bgcolor: deepPurple[500] }}>
                      {user.name[0]}
                    </Avatar>
                    <Box sx={{ ml: "10px" }}>
                      <Typography fontWeight="semi-bold">
                        {user.name}
                      </Typography>
                      <Typography>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </Typography>
                    </Box>
                  </Box>
                </MenuItem>
                <MenuItem onClick={handleClose}>
                  <Box sx={{ display: "flex" }} onClick={handleLogout}>
                    <LogoutIcon sx={{ mr: "10px" }} />
                    <Typography>Sign out</Typography>
                  </Box>
                </MenuItem>
              </Menu>
            </div>
          </Box>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
