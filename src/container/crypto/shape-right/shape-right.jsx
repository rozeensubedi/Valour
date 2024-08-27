import React from "react"
import ShapeRightStyle from "./shape-right.style"
import ShapeRightImg from "../../../common/assets/images/crypto/highlights/shape-right.webp"

function ShapeRight() {
  return (
    <ShapeRightStyle>
      <div className="shape-right-image animation">
        <img src={ShapeRightImg} alt="" />
      </div>
    </ShapeRightStyle>
  )
}

export default ShapeRight
