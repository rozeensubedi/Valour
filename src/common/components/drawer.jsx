import React, { useState, useCallback } from "react"
import SwipeableDrawer from "@mui/material/SwipeableDrawer"
import { RxHamburgerMenu } from "react-icons/rx"
import { RxCross1 } from "react-icons/rx"

export default function SwipeableTemporaryDrawer({
  children,
  offsetDirection = "right",
}) {
  const [isDrawerOpen, setDrawerOpen] = useState({
    top: false,
    left: false,
    bottom: false,
    right: false,
  })

  // const toggleDrawer = useCallback(
  //   (anchor, open) => event => {
  //     // if (event &&
  //     //   event.type === "keydown" &&
  //     //   (event.key === "Tab" || event.key === "Shift")
  //     // ) {
  //     //   return;
  //     // }
  //     setDrawerOpen({ ...isDrawerOpen, [anchor]: open })
  //   },
  //   []
  // )
  const toggleDrawer = useCallback(
    (anchor, open) => ()=> {
      
      setDrawerOpen(prevState => ({...prevState, [anchor]: open}))
    },
    [isDrawerOpen]
  )

  return (
    <div className="site-offcanvas">
      <button
        onClick={toggleDrawer(offsetDirection, true)}
        className="hamburger-menu"
        aria-label="Open Menu"
      >
        <RxHamburgerMenu size={25} />
      </button>
      <SwipeableDrawer
        anchor={offsetDirection}
        open={isDrawerOpen[offsetDirection]}
        onClose={toggleDrawer(offsetDirection, false)}
        onOpen={toggleDrawer(offsetDirection, true)}
      >
        <div className="drawer-wrapper">
          <button
            onClick={toggleDrawer(offsetDirection, false)}
            aria-label="Close Menu"
          >
            <RxCross1 size={20} />
          </button>
          {children}
        </div>
      </SwipeableDrawer>
    </div>
  )
}
