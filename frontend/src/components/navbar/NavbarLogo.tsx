import { Box, Typography } from "@mui/material";
import React from "react";
import Icon from "./../../../assets/Catalyst.svg";
import Image from "next/image";
import { useRouter } from "next/navigation";

/**
 * A logo component for displaying in the nav bar
 */
const NavbarLogo: React.FC<{
  text?: string;
  role?: string;
}> = ({ text = "Catalyst", role }) => {
  const router = useRouter();

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <Image
          src={Icon}
          priority
          width={50}
          height={50}
          alt="Catalyst logo"
          onClick={() => {
            router.push(`/${role}`);
          }}
          style={{ cursor: "pointer" }}
          className="logo-hover"
        />
        <Typography
          variant="h5"
          sx={{ color: "#000000", flexGrow: "1", ml: 1 }}
        >
          {text.length > 60 ? `${text.slice(0, 60 - 3)}...` : text}
        </Typography>
      </Box>
    </Box>
  );
};

export default NavbarLogo;
