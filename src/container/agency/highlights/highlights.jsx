import React from "react"
import {HighlightsWrapper} from "./highlights.style";
import "./highlights.css"

function Highlights() {
    return (
        <>
            <div className="body-line body-line-l1"></div>
            <div className="body-line body-line-l2"></div>
            <div className="body-line body-line-r1"></div>
            <div className="body-line body-line-r2"></div>

            <HighlightsWrapper>
                <div className="rainbow-gradient-circle"></div>
                <div className="rainbow-gradient-circle theme-pink"></div>
            </HighlightsWrapper>
        </>


    )
}

export default Highlights
