import React from "react"
import { TestimonialWrapper } from "./testimonial.style"
import BlockSelection from "./block-selection"
import { graphql, useStaticQuery } from "gatsby"

function Testimonial() {
  const data = useStaticQuery(graphql`
    query agencyTestimonial {
      allAgencyJson {
        edges {
          node {
            agencyTestimonial {
              alt
              content
              designation
              id
              name
              img {
                childImageSharp {
                  gatsbyImageData
                }
              }
            }
          }
        }
      }
    }
  `)

  const { agencyTestimonial } = data.allAgencyJson.edges[0].node


  return (
    <TestimonialWrapper id="testimonial">
      <section className="site-section site-testimonial-section">
        <BlockSelection testimonials={agencyTestimonial} />
      </section>
    </TestimonialWrapper>
  )
}

export default Testimonial
