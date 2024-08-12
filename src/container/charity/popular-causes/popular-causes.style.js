import styled from "styled-components"

const PopularCausesStyle = styled.section`
  background: #f1f1f1;

  .cause-donation-item {
    background: #fff;
    overflow: hidden;
  }
  .image-wrapper {
    overflow: hidden;
  }
  img {
    height: 100%;
    width: 100%;
    object-fit: cover;
    transition: all 0.4s ease-in-out;
  }

  .cause-donation-item-content {
    padding: 2rem;
  }

  .cause-donation-item h4 {
    border-bottom: 1px solid #f1f1f1;
    padding: 1rem 0;
    font-weight: 500;
  }

  .amount-area span {
    display: block;
  }

  .amount-area .column {
    align-self: center;
    text-align: center;
  }

  .amount-area > div > *:not(:last-child) {
    border-right: 1px solid #f1f1f1;
  }

  .cause-donation-item-content {
    position: relative;
  }

  .button {
    color: #fff;
    display: flex;
    padding: 2rem 1rem !important;
    justify-content: center;
    align-items: center;
    gap: 3rem;
    font-size: var(--site-font-size-small);
  }

  .progress-denoter {
    position: absolute;
    top: -35%;
    left: 5%;
    width: 90%;
    background: #fff;
    padding: 0.8rem 1.5rem;
    border-radius: 1.5rem;
    box-shadow: 3px 3px 25px 3px rgba(26, 26, 26, 0.06);
    transition: background 0.4s linear;
  }

  .progress-denoter p {
    margin: 0 !important;
  }
  .semi-title {
    font-size: var(--site-font-size-small);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 500;
  }
  .progress-denoter strong {
    font-size: var(--site-font-size-small);
    font-weight: 700;
  }

  .progress-denoter span,
  .amount-area span {
    font-size: var(--site-font-size-small);
    font-weight: 400;
    color: var(--site-primary-color);
  }
  .cause-donation-item:hover .progress-denoter {
    background: var(--site-primary-color);
    color: #fff;
  }
  .cause-donation-item:hover .progress-denoter span {
    color: #fff;
  }
  .cause-donation-item:hover img {
    transform: scale(1.1);
  }
    .swiper {
    overflow: visible !important;
    }
    .swiper-pagination {
    bottom: -6rem !important;
    }
`

export default PopularCausesStyle
