import styled from "styled-components"

const BannerStyle = styled.section`
  .site-banner-section .banner-sub-title {
    color: var(--site-secondary-color);
    font-size: var(--site-font-size-medium);
    font-weight: 700;
    margin-bottom: 1rem;
  }
  .site-banner-section .site-title {
    background-image: linear-gradient(to right, var(--site-primary-color) 0%, var(--site-secondary-color) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`

export default BannerStyle
