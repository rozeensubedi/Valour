import React from "react"
import IgItemShowcaseStyle from "./ig-item-showcase.style"

import IgImageWrapper from "./ig-image-wrapper/ig-image-wrapper";

function IgItemShowcase() {
  return (
   <IgItemShowcaseStyle>
     <div className="ig-item-showcase">
      <IgImageWrapper/>
      <IgImageWrapper/>
      <IgImageWrapper/>
      <IgImageWrapper/>
     
      
    </div>
   </IgItemShowcaseStyle>
  )
}

export default IgItemShowcase
