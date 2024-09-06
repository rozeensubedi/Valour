import styled from "styled-components"

const OurAppStyle = styled.section`
  .app-section-content {
    position: relative;
    padding-top: 6rem;
    padding-bottom: 6rem;
  }
  .app-screenshot-image {
    width: 100%;
    text-align: center;
  }
  .content-area {
    width: 65%;
  }
  .store-item-wrapper p {
    margin-bottom: 0;
  }
  .store-section {
    padding: 6rem;
    margin: 4rem 0;
    background: linear-gradient(
      113deg,
      #233544 0.67%,
      #0b151f00 49.34%,
      #233542
    );
    border: 1px solid rgba(255, 255, 255, 0.15);
    display: flex;
    gap: 10rem;
    align-items: center;
    text-align: center;
  }
  .store-section-left {
    justify-content: flex-start;
    border-radius: 1.5rem 0 0 1.5rem;
  }
  .store-section-right {
    justify-content: flex-end;
    border-radius: 0 1.5rem 1.5rem 0;
  }
  .content-area-right {
    margin-left: auto;
  }
  .store-item-wrapper > p {
    color: #fff;
    font-weight: 500;
    font-size: var(--site-font-size-small);
  }
  @media only screen and (min-width: 992px) {
    .app-screenshot-image {
      position: absolute;
      top: 0;
      left: 50%;
      transform: translate(-50%);
      z-index: 5;
    }
  }
  @media only screen and (max-width: 991px) {
    .app-screenshot {
      position: relative;
    }
    .content-area {
      width: 100%;
      text-align: center;
    }
    .store-section {
      border-radius: 1.5rem !important;
      justify-content: center;
      margin: 3rem 0;
      padding: 3rem;
    }

  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .store-section {
      padding: 4rem 2rem;
    }
    .store-section-left,
    .store-section-right {
      gap: 4rem;
    }
    .content-area .site-title-medium {
      font-size: 2.4rem;
    }
    .content-area {
      width: 60%;
    }
  }
`
export default OurAppStyle
