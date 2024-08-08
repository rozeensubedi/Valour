const { default: styled } = require("styled-components")

const TeamStyle = styled.div`
  .team-content-detail {
    background-color: #0b1426;
    border: 0.1rem solid #262933;
    padding: 5rem;
    position: relative;
  }
  .team-content-detail:after {
    position: absolute;
    top: 0;
    left: 0;
    content: "";
    width: 60px;
    height: 60px;
    border-top: solid 30px var(--site-primary-color);
    border-left: solid 30px var(--site-primary-color);
    border-bottom: solid 30px transparent;
    border-right: solid 30px transparent;
    transition: 0.3s;
  }
  .team-content-detail:hover:after {
    border-top-color: var(--site-secondary-color);
    border-left-color: var(--site-secondary-color);
  }
  .team-image-content img {
    height: 15rem;
    width: 15rem;
    border-radius: 50%;
    object-fit: cover;
    margin: 3rem 0;
    filter: grayscale(100%);
    transition: 0.3s;
  }
  .team-content-info span {
    color: #888e9e;
    display: block;
    font-weight: 500;
    margin-bottom: 2rem;
  }
  .team-rating {
    border: 0.2rem solid var(--site-alt-text-color);
    position: absolute;
    padding: 0rem 1rem;
    top: 1rem;
    right: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }
  .team-social-icons {
    display: flex;
    justify-content: center;
    position: relative;
    align-items: center;
  }
  .team-social-icons .social-left {
    transform: translateX(20px);
    opacity: 0;
    transition: all 0.5s ease-in-out;
  }
  .team-social-icons .social-right {
    transform: translateX(-20px);
    opacity: 0;
    transition: all 0.5s ease-in-out;
  }
  .social-trigger {
    background: #fff;
    position: relative;
    color: #000;
    font-size: 2.5rem;
    padding: 0.1rem 1rem;
    transition: all 0.5s ease-in-out;
  }
  .social-trigger {
    -webkit-clip-path: polygon(
      0 25%,
      50% 0,
      100% 25%,
      99% 75%,
      50% 100%,
      0 75%
    );
    clip-path: polygon(0 25%, 50% 0, 100% 25%, 99% 75%, 50% 100%, 0 75%);
  }
  .team-content-detail:hover .team-social-icons > .social-left,
  .team-content-detail:hover .team-social-icons > .social-right {
    transform: translateX(0);
    opacity: 1;
  }
  .team-content-detail:hover .team-image-content img {
    filter: grayscale(0);
  }
  .team-content-detail:hover .social-trigger {
    transform: rotate(180deg);
  }

  .social-right,
  .social-left {
    display: flex;
    gap: 1rem;
    align-items: center;
  }
  .social-right > span,
  .social-left > span {
    border: 2px solid var(--site-alt-text-color);
    background: transparent;
    padding: 0.1rem 0.5rem;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 4rem;
    width: 4rem;
    border-radius: 50%;
  }
  .social-right {
    padding-left: 1rem;
  }
  .social-left {
    padding-right: 1rem;
  }
  @media only screen (min-width: 1201px) and (max-width: 1600px) {
    .team-content-detail {
      padding-left: 2rem;
      padding-right: 2rem;
    }
  }
`

export default TeamStyle;
