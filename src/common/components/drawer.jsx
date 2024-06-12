import React, { useState, useCallback } from "react";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross1 } from "react-icons/rx";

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
      <span onClick={toggleDrawer(!isDrawerOpen)} className="hamburger-menu">
        <RxHamburgerMenu size={25} />
      </span>
      <SwipeableDrawer
        anchor="right"
        open={isDrawerOpen}
        onClose={toggleDrawer(false)}
        onOpen={toggleDrawer(true)}
      >
        <div className="drawer-wrapper">
          <button onClick={toggleDrawer(false)}>
            <RxCross1 size={20} />
          </button>
          {children}
        </div>
      </SwipeableDrawer>
    </div>
  )
}
