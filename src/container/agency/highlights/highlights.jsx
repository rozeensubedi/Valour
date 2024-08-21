import React from "react"
import {HighlightsWrapper} from "./highlights.style";
import "./highlights.css"

function Highlights() {
    return (
        <>
            <div className="site-vertical-line vertical-line-1"></div>
            <div className="site-vertical-line vertical-line-2"></div>
            <div className="site-vertical-line vertical-line-3"></div>
            <div className="site-vertical-line vertical-line-4"></div>

            <HighlightsWrapper>
                <div className="site-gradient-circle"></div>
                <div className="site-gradient-circle gradient-circle-alt"></div>
            </HighlightsWrapper>
        </>


    )
}

export default Highlights
