import styled from "styled-components"
import BannerBgImg from "../../../common/assets/images/crypto/banner/banner-bg-image.webp"

const BannerStyle = styled.section`
  .site-section.site-banner-section {
    background-image: url(${BannerBgImg});
    background-position: top center;
    background-repeat: no-repeat;
    background-size: 100% auto;
    position: relative;
    padding: 13rem 0;
  }

  .section-header h2 span {
    display: inline-block;
    color: var(--site-primary-color);
  }
  .counter-time {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    flex-wrap: wrap;
    justify-content: space-around;
  }
  .banner-content-detail {
    background-color: rgba(242, 242, 254, 0.1);
    border: 0.1rem solid rgba(255, 255, 255, 0.28);
    border-radius: 2rem;
    padding: 3rem;
    backdrop-filter: blur(7px);
  }
  .counter-number-items {
    background: #232325;
    border: 0.1rem solid var(--site-primary-color);
    border-radius: 0.5rem;
    display: inline-block;
    padding: 0.5rem 1.3rem;
  }
  .token-button {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
  }
  .token-price-goal,
  .token-title-detail {
    display: flex;
    align-itmes: center;
    justify-content: space-between;
  }
  .token-price-goal span {
    display: block;
    font-weight: 700;
  }
  .token-title-detail span {
    color: #898990;
    font-weight: 400;
  }
  .token-button a:last-child {
    color: var(--site-text-color);
    border: 0.1rem solid #fff;
  }
  .token-button a:last-child:hover {
    background: #fff;
    color: var(--site-alt-text-color);
  }
  @media only screen and (min-width: 992px) {
    .site-banner-section .column-6:first-child {
      padding-right: 5rem;
      align-self: center;
    }
  }
  @media only screen and (min-width: 1201px) {
    .site-banner-section .column-6:last-child {
      padding-left: 5rem;
      align-self: center;
    }
  }
  @media only screen and (max-width: 767px) {
    .section-header {
      text-align: center;
    }
    .counter-title {
      margin-bottom: 2rem;
    }
    .button {
      text-align: center;
    }
    .token-title-detail {
      justify-content: space-between;
      text-align: left;
    }
    .token-title-detail span:first-child {
      text-align: start;
      flex: 1;
    }
    .token-title-detail span:last-child {
      text-align: end;
      flex: 1;
    }
  }
`

export default BannerStyle
