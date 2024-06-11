import React, { useState, useCallback } from "react";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { GiHamburgerMenu } from "react-icons/gi";

export default function SwipeableTemporaryDrawer({ children }) {
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = useCallback(
    (open) => (event) => {
      if (
        event?.type === "keydown" &&
        (event.key === "Tab" || event.key === "Shift")
      ) {
        return;
      }
      setDrawerOpen(open);
    },
    []
  );

  return (
    <div className="site-offcanvas">
      <span
        onClick={toggleDrawer(!isDrawerOpen)}
        className="hamburger-menu"
      >
        <GiHamburgerMenu size={30} />
      </span>
      <SwipeableDrawer
        anchor="right"
        open={isDrawerOpen}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
      >
        <div className="drawer-wrapper">
          <button onClick={toggleDrawer(false)}>x</button>
          {children}
        </div>
      </SwipeableDrawer>
    </div>
  );
}
