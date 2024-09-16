import styled from "styled-components"

const AboutStyle = styled.section`
  margin-bottom: 6rem;
  .about-image-one img {
    width: 100%;
    height: 55rem;
    object-fit: cover;
    border-radius: 2rem;
  }
  .about-image-two img {
    width: 40%;
    height: 30rem;
    object-fit: cover;
    border-radius: 2rem;
    border: 1rem solid var(--site-bg-color);
  }
  .about-image-two {
    position: absolute;
    bottom: -8rem;
    left: 0;
    display: flex;
    align-items: end;
  }
  .about-image-one {
    margin-left: 8rem;
    margin-right: 8rem;
  }
  .about-video-detail {
    background: var(--site-secondary-color);
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
    color: var(--site-alt-text-color);
    font-size: 2rem;
    font-weight: 500;
    max-width: 30rem;
    align-items: center;
    margin-bottom: 3rem;
    padding-right: 2rem;
    position: relative;
  }
  .about-video-detail a {
    width: 5rem;
    height: 5rem;
    display: flex;
    align-items: center;
    color: var(--site-alt-text-color);
    background: var(--site-primary-color);
    justify-content: center;
  }
  .about-featured-detail ul {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    margin: 0;
  }
  .about-featured-detail li:nth-child(2) .featured-icons {
    background-color: var(--site-secondary-color);
  }
  .site-about-section .column-6:first-child {
    margin-bottom: 7rem;
  }
  .about-featured-detail li {
    display: flex;
    align-items: center;
    gap: 2rem;
    font-size: 2rem;
    font-weight: 600;
  }
  .about-featured-detail .featured-icons {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 4rem;
    height: 4rem;
    background: orange;
    border-radius: 50%;
    padding: 1rem;
    color: var(--site-alt-text-color);
  }
  .about-featured-detail ul li {
    width: 50%;
    margin-bottom: 1rem;
  }
  .featured-sub-title {
    font-size: 1.6rem;
    font-weight: 400;
    color: #878787;
  }
  .about-border {
    position: relative;
    width: 100%;
    height: 0.1rem;
    background-color: #dddddd;
    margin: 2rem 0 3rem;
  }
  .about-border:after {
    content: "";
    width: 0.7rem;
    height: 0.7rem;
    content: "";
    background-color: var(--site-secondary-color);
    border-radius: 50%;
    left: 0;
    top: -0.3rem;
    position: absolute;
    animation: move 15s linear infinite;
  }
  .about-featured-bottom ul {
    margin: 0;
  }
  .about-featured-bottom li {
    display: flex;
    gap: 1rem;
    align-items: center;
    margin-bottom: 1rem;
  }
  .about-shape-one {
    position: absolute;
    bottom: -12rem;
    left: -4rem;
    z-index: -1;
    animation: zooms 3s linear 0s infinite;
  }
  .about-shape-two {
    position: absolute;
    top: 2rem;
    left: 3rem;
    animation: bounce 3s linear 0s infinite;
  }

   .modal-video{
    position: fixed;
    top: 0;
    right: 0;
    height: 100%;
    width: 100%;
    background-color: rgba(0,0,0,.8);
    z-index: 1000;
  }
  .modal-video-inner{
    display: flex;
    max-width: 96rem;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    justify-content: center;
  }
  .modal-video-wrapper{
    position: relative;
    display: flex;
    width: 1139px;
    height: 100%;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
    padding-bottom: 56.25%:
  }
  .modal-video-wrapper > iframe{
    position: absolute;
    width: 90%;
    height: 90%;
    left: 3rem;
    top: 3rem;
  }
  .close-video{
    position: absolute;
    top: 2rem;
    right: -11.8rem;
    background: none;
  }

  @keyframes move {
    0%,
    100% {
      left: 0;
    }
    50% {
      left: 100%;
    }
  }
  @keyframes bounce {
    0% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-15px);
    }
    100% {
      transform: translateY(0px);
    }
  }
  @keyframes zooms {
    100%,
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(0.9);
    }
  }
  @media only screen and (max-width: 1200px) {
    .about-shape-one {
      display: none;
    }
    .site-about-section .column-6:first-child {
      margin-bottom: 10rem;
    }
      .modal-video-wrapper > iframe{
        width: 70%;
        height: 65%;
        left: 8rem;
        top: 10rem;
      }
        .modal-video-wrapper >  button{
          right:2.2rem;
        }
  }
  @media only screen and (max-width: 767px) {
    .about-featured-detail ul {
      flex-direction: column;
      align-items: start;
    }
    .about-featured-detail ul li {
      width: 100%;
    }
    .about-shape-two {
      display: none;
    }
    .about-image-one {
      margin: 0;
    }
    .about-image-one img {
      height: 40rem;
    }
    .about-image-two {
      position: relative;
      bottom: 0;
      flex-direction: column;
      margin-top: 2rem;
      align-items: start;
    }
    .about-image-two img {
      border: none;
      margin-bottom: 2rem;
      width: 100%;
    }
    .site-about-section .column-6:first-child {
      margin-bottom: 2rem;
    }
  }
`

export default AboutStyle
