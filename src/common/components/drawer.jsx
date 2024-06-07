import * as React from "react"
import Box from "@mui/material/Box"
import SwipeableDrawer from "@mui/material/SwipeableDrawer"
import { GiHamburgerMenu } from "react-icons/gi"

export default function SwipeableTemporaryDrawer(props) {
  const [state, setState] = React.useState({
    right: false,
  })

  const toggleDrawer = (anchor, open) => event => {
    if (
      event &&
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return
    }

    setState({ ...state, [anchor]: open })
  }

  return (
    <div>
        <React.Fragment key={"right"}>
          <span
            onClick={toggleDrawer("right", !state["right"])}
            className="hamburger-menu"
          >
            <GiHamburgerMenu size={30} />
          </span>
          <SwipeableDrawer
            anchor={"right"}
            open={state["right"]}
            onClose={toggleDrawer("right", false)}
            onOpen={toggleDrawer("right", true)}
          >
            <div className="drawer-wrapper">
              <button onClick={toggleDrawer("right", false)}>X</button>

              {props.children}
            </div>
          </SwipeableDrawer>
        </React.Fragment>
    </div>
  )
}
