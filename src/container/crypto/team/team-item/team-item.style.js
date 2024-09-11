import styled from "styled-components"

const TeamItemStyle = styled.div`
  .team-image-content img {
    height: 22rem;
    width: 22rem;
    padding: 1.5rem;
    margin-left: auto;
    margin-right: auto;
    border-radius: 50%;
    object-fit: cover;
    filter: grayscale(100%);
    transition: all 0.3s ease-in-out;
  }
  .team-image-content:before {
    content: "";
    left: 0;
    right: 0;
    top: 0;
    width: 22rem;
    height: 22rem;
    margin: 0 auto;
    background: transparent;
    border: 2px dashed var(--site-primary-color);
    border-radius: 50%;
    position: absolute;
    transition: opacity 0.3s linear;
    animation: rotate 10s linear infinite;
    opacity: 0;
  }
  .team-content-info span {
    color: #888e9e;
    display: block;
    font-size: 1.8rem;
    font-weight: 400;
    margin-bottom: 2rem;
  }
  .team-social-icons {
    display: flex;
    gap: 1rem;
    justify-content: center;
    position: relative;
    align-items: center;
  }
  .social-right,
  .social-left {
    display: flex;
    gap: 1rem;
    align-items: center;
  }
  .social-right > span,
  .social-left > span {
    background-color: rgba(242, 242, 254, 0.1);
    padding: 0.8rem;
    height: 3rem;
    width: 3rem;
    border-radius: 50%;
  }
  .social-right a,
  .social-left a {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    width: 100%;
  }
  @keyframes rotate {
    from {
      -webkit-transform: rotate(0deg);
      transform: rotate(0deg);
    }
    to {
      -webkit-transform: rotate(360deg);
      transform: rotate(360deg);
    }
  }
`

export default TeamItemStyle
