import styled from "styled-components"

const OurAppStyle = styled.section`
  background: #0a0a11;
  text-align: center;
  .content-area {
    width: 65%;
  }
  .wrapper > p {
    padding-bottom: 3rem;
  }

  .store-section {
    padding: 3.5rem 6.8rem 3.5rem 4.5rem;
    margin: 4rem 0;
    background: linear-gradient(
      113deg,
      #233544 0.67%,
      #0b151f00 49.34%,
      #233542
    );
    border: 1px solid rgba(255, 255, 255, 0.15);
    margin-right: -0.5rem;
    display: flex;
    gap: 10rem;
    align-items: center;
    text-align: center;
  }
  h4,
  h3 {
    color: #fff;
  }
  .container-wrapper {
    position: relative;
    padding-top: 5rem;
  }
  .container-wrapper .column-row {
    align-items: center;
  }
  .app-screenshot {
    position: absolute;
    left: 35%;
    z-index: 5;
  }

  .content-area-left {
    margin-right: auto;
    text-align: left;
  }
  .content-area-right {
    margin-left: auto;
    text-align: right;
  }
  .content-wrapper-right {
    text-align: right;
  }

  .store-section-left {
    justify-content: flex-start;
    border-radius: 1.5rem 0 0 1.5rem;
  }
  .store-section-right {
    justify-content: flex-end;
    border-radius: 0 1.5rem 1.5rem 0;
  }
  .store-item-wrapper > p {
    color: #fff;
    font-size: var(--site-font-size-small);
  }

  @media only screen and (max-width: 1200px) {
    .app-screenshot {
      position: relative;
    }
    .content-area {
      text-align: center !important;
      width: 100%;
    }
    .store-section {
      border-radius: 1.5rem !important;
      justify-content: center;
    }
  }
`
export default OurAppStyle
