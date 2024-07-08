import styled from "styled-components"
import PageBanner from "../../../common/assets/images/healthcare/page-banner/page-banner-img.webp"

const PageBannerStyle = styled.div`
  .site-page-banner {
    background-image: url(${PageBanner});
    background-repeat: no-repeat;
    background-position: center center;
    background-size: cover;
    padding: 12rem 0;
    overflow: hidden;
    text-align: center;
  }
  .breadcumb-menu {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    justify-content: center;
    list-style: none;
    margin: 0;
  }
  .breadcumb-menu li {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    font-size: var(--site-font-size-normal);
    font-weight: 800;
  }
  .breadcumb-menu li a {
    color: var(--site-primary-color);
  }
`
export default PageBannerStyle
