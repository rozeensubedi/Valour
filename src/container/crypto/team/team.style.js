const { default: styled } = require("styled-components")

const TeamStyle = styled.div`
  text-align: center;
  .team-item {
    background: var(--site-secondary-bg-color);
    padding: 1.5rem 3rem;
    clip-path: polygon(
      0% 20%,
      15% 0%,
      0% 0%,
      100% 0%,
      100% 0%,
      100% 100%,
      20% 100%,
      0% 80%
    );
    border: 2px solid var(--site-alt-text-color);
    padding: 4rem 4.4rem;
    min-height: 36.6rem;
    position: relative;
  }
  .team-item::after {
    position: absolute;
    top: 0;
    right: 0;
    content: "";
    padding: 1rem;
    background: red;
    height: 10px;
    width: 10px;
  }
  .team-item img {
    height: 15rem;
    width: 15rem;
    border-radius: 50%;
    object-fit: cover;
    margin: 2rem 0;
    filter: grayscale(100%);
    transition: 0.3s;
  }
  .content-paragraph {
    color: #888e9e;
    font-weight: 600;
    display: block;
  }
  .rating {
    border: 2px solid var(--site-alt-text-color);
    position: absolute;
    padding: 0rem 1rem;
    top: 1rem;
    right: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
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
    -webkit-clip-path: polygon(0 25%, 50% 0, 100% 25%, 99% 75%, 50% 100%, 0 75%);
    clip-path: polygon(0 25%, 50% 0, 100% 25%, 99% 75%, 50% 100%, 0 75%);
  }
  .team-item:hover .social-section > .social-left, 
  .team-item:hover .social-section > .social-right {
    transform: translateX(0);
    opacity: 1;
  }
  .team-item:hover.team-item > img {
    filter: grayscale(0);
  }
  .team-item:hover .social-trigger {
    transform: rotate(180deg);
  }
  .social-section {
    display: flex;
    justify-content: center;
    position: relative;
    align-items: center;
  }
  .social-section .social-left {
    transform: translateX(20px);
    opacity: 0;
    transition: all 0.5s ease-in-out;
  }
  .social-section .social-right {
    transform: translateX(-20px);
    opacity: 0;
    transition: all 0.5s ease-in-out;
  }
  .social-right, .social-left {
    display: flex;
    gap: 1rem;
    align-items: center;
  }
  .social-right > span, .social-left > span {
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
`;

export default TeamStyle;
