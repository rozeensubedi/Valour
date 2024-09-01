import React from "react"
import { HeaderWrapper } from "./header.style"
import { graphql, useStaticQuery } from "gatsby"
import TopHeader from "./top-header"
import Navbar from "./navbar"
function Header() {
  const data = useStaticQuery(graphql`
    query agencySocialAndNavbar {
      allAgencyJson {
        edges {
          node {
            agencyNavbar {
              navbarButton
              navItems {
                link
                title
              }
              image {
                childImageSharp {
                  gatsbyImageData(width: 200, layout: CONSTRAINED)
                  id
                }
              }
            }
            agencySocialLinks {
              link
              text
            }
          }
        }
      }
    }
  `)

  const { agencyNavbar, agencySocialLinks } = data.allAgencyJson.edges[0].node

  return (
    <HeaderWrapper id="header-wrapper">
      <TopHeader socialLinks={agencySocialLinks} />
      <Navbar navbarItems={agencyNavbar} />
    </HeaderWrapper>
  )
}

export default Header
