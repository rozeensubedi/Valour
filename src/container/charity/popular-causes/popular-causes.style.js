import styled from "styled-components"

const PopularCausesStyle = styled.section`
  .causes-swiper-wrapper .swiper {
    padding: 0 1.5rem 6rem;
  }
  .cause-content-detail {
    background-color: var(--site-bg-color);
    border-radius: 2rem;
    box-shadow: 0px 0px 15px 0px rgba(26, 26, 26, 0.1);
    overflow: hidden;
  }
  .cause-content-image img {
    width: 100%;
    height: 25rem;
    object-fit: cover;
    transition: all 0.4s ease-in-out;
  }
  .cause-content-detail:hover .cause-content-image img {
    transform: scale(1.1);
  }
  .cause-content-image {
    overflow: hidden;
    position: relative;
  }
  .cause-progress-bar {
    width: 82%;
    margin-left: auto;
    margin-right: auto;
    margin-top: -5rem;
    position: relative;
    background: var(--site-bg-color);
    padding: 0.5rem 1.5rem;
    border-radius: 1.5rem;
    box-shadow: 3px 3px 25px 3px rgba(26, 26, 26, 0.1);
    transition: background 0.4s linear;
    z-index: 12;
  }
  .cause-progress-bar .MuiSlider-root {
    padding: 0.5rem 0;
  }
  .cause-progress-bar p {
    margin: 0 !important;
  }
  .progress-bar-number {
    font-size: var(--site-font-size-small);
    font-weight: 700;
  }
  .cause-progress-bar span {
    font-size: var(--site-font-size-small);
    font-weight: 500;
    color: var(--site-primary-color);
  }
  .cause-content-detail:hover .cause-progress-bar span {
    color: var(--site-alt-text-color);
  }
  .cause-content-detail:hover .cause-progress-bar {
    background: var(--site-secondary-color);
    color: var(--site-alt-text-color);
  }
  .cause-content-detail h3 {
    border-bottom: 1px solid #f1f1f1;
    padding-bottom: 1.5rem;
    font-weight: 600;
  }
  .cause-donation-content {
    position: relative;
    padding: 2rem 2rem 3rem;
  }
  .cause-donation-amount {
    display: flex;
    justify-content: space-between;
    margin-top: 1.5rem;
  }
  .donation-amount-list span {
    display: block;
  }
  .donation-amount-list {
    position: relative;
    min-width: 30%;
    width: 30%;
  }
  .donation-amount-list:nth-child(2) {
    min-width: 40%;
    width: 40%;
    padding: 0 1rem;
    align-items: center;
    display: flex;
    flex-direction: column;
  }
  .donation-amount-list:last-child {
    align-items: end;
    display: flex;
    flex-direction: column;
  }
  .donation-amount-list .donation-title {
    font-size: 1.8rem;
    font-weight: 700;
  }
  .donation-amount-list .donation-amount {
    font-weight: 500;
    color: var(--site-primary-color);
  }
  .donation-amount-list:last-child .donation-amount {
    color: var(--site-secondary-color);
  }
  .donation-amount-list:first-child:before,
  .donation-amount-list:nth-child(2):before {
    position: absolute;
    content: "";
    width: 1px;
    height: 90%;
    background: #eeeeee;
    right: 0;
    top: 0;
    bottom: 0;
    margin: auto;
  }
  .button {
    color: var(--site-alt-text-color);
    display: flex;
    padding: 2rem 1rem !important;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    font-size: var(--site-font-size-small);
  }
  @media only screen and (max-width: 991px) {
    .cause-content-detail h3{
      font-size: 2.5rem;
    }
  }
`

export default PopularCausesStyle
