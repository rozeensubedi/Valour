import React from "react"
import IgItemShowcaseStyle from "./ig-item-showcase.style"

import IgImageWrapper from "./ig-image-wrapper/ig-image-wrapper"
import { getImage } from "gatsby-plugin-image"

function IgItemShowcase({ images }) {
  return (
    <IgItemShowcaseStyle>
      <div className="ig-item-showcase">
        {images &&
          images.map((image, index) => {
            const newImage = getImage(image);
            return (
              <IgImageWrapper
                key={`ig-item-image-${index}`}
                image={newImage}
                loading="lazy"
                alt={`Instagram ${index + 1}`}
              />
            )
          })}
      </div>
    </IgItemShowcaseStyle>
  )
}

export default IgItemShowcase
