import React from "react"

function OurAppInfo({title, content, alignment}) {
  return (
<div className={`content-area content-area-${alignment}`}>
      <h3 className="site-title site-title-medium">
       {title}
      </h3>
      <p>
        {content}
      </p>
    </div>
  )
}

export default OurAppInfo
