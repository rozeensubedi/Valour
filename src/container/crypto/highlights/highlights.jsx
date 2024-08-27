import React from "react"
import HighlightsImg from "../../../common/assets/images/crypto/highlights/highlights-image.webp"
import HighlightsStyle from "./highlights.style"

function Highlights() {
  return (
    <HighlightsStyle>
      <div className="highlights-image">
        <img src={HighlightsImg} alt="" />
      </div>
    </HighlightsStyle>
  )
}

export default Highlights
