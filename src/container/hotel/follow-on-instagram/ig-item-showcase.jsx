import React from "react"
import IgItemShowcaseStyle from "./ig-item-showcase.style"

import IgImageWrapper from "./ig-image-wrapper/ig-image-wrapper";

function IgItemShowcase({images}) {
  return (
   <IgItemShowcaseStyle>
     <div className="ig-item-showcase">
      {images && images.map((image, index)=>{
return <IgImageWrapper key={`ig-item-image-${index}`} image={image}/>

      })}
    
    </div>
   </IgItemShowcaseStyle>
  )
}

export default IgItemShowcase
