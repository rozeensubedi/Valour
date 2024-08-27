import React from "react"
import ShapeLeftStyle from "./shape-left.style"
import ShapeLeftImg from "../../../common/assets/images/crypto/highlights/shape-right.webp"

function ShapeLeft() {
  return (
    <ShapeLeftStyle>
      <div className="shape-left-image animation">
        <img src={ShapeLeftImg} alt="" />
      </div>
    </ShapeLeftStyle>
  )
}

export default ShapeLeft

