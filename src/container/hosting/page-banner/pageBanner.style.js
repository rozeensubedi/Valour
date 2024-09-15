import styled from "styled-components"
import shapeDot from "../../../common/assets/images/hosting/page-banner/shape-dot.webp"

const PageBannerStyle = styled.section`
  .page-banner-content {
    position: relative;
    padding-top: 0;
    padding-bottom: 5rem;
  }
  .site-page-banner {
    position: relative;
    min-height: 70rem;
    padding: 21rem 0 16rem;
    color: var(--site-alt-text-color);
    background: linear-gradient(
      180deg,
      var(--site-primary-color) 0%,
      var(--site-secondary-color) 100%
    );
  }
  .site-page-banner:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    background-image: url(${shapeDot});
  }
  .banner-sub-title {
    display: inline-block;
    font-size: 1.4rem;
    font-weight: 500;
    color: #ffefef;
    background: #ffffff1a;
    padding: 1rem;
    margin-bottom: 1rem;
  }
  .page-banner-content .site-header-section {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    z-index: 222;
  }
  .section-header .site-title {
  color: #fff !important;
  }
  .page-banner-image {
    text-align: right;
  }
  .site-page-banner a,
  .page-banner-content .navbar-button-wrapper a:hover {
    background-color: #ffc107;
    color: var(--site-text-color);
  }
  .site-page-banner a:hover {
    background-color: #0c0c5f;
    color: #ffc107;
    border-color: #0c0c5f;
  }
  @media only screen and (max-width: 767px) {
    .site-page-banner .column-row .column-6:last-child {
      display: none;
    }
    .site-page-banner {
      min-height: 65rem;
    }
  }
`

export default PageBannerStyle
