import { MenuList } from "@mui/material";
import { ReactNode } from "react";

/**
 * A list component displaying, selecting and editing tutorial sections
 */
const Sidebar = (props: { children: Iterable<ReactNode> }) => {
  return (
    <MenuList
      sx={{
        height: "fit-content",
        width: "20em",
        backgroundColor: "white",
        borderRadius: "0.3em",
        boxShadow: "0 0 10px black",
      }}
    >
      {props.children}
    </MenuList>
  );
};

export default Sidebar;
