import React from "react"

function RoadmapItem({ title, list, time, alignType }) {
  return (
    <div className="roadmap-top-items">
      <h3 className="site-title site-title-medium">{title}</h3>
      {list}
      <div className="roadmap-year-detail">
      {alignType == "top" && <span>{time}</span>}

        <div className="roadmap-circle">
            <span></span>
        </div>
        {alignType == "bottom" && <span>{time}</span>}
      </div>
    </div>
  )
}

export default RoadmapItem
