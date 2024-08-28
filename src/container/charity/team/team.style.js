import styled from "styled-components"

const TeamStyle = styled.section`
  .team-content-detail {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: var(--site-tertiary-bg-color);
    padding: 1.5rem 3rem;
    position: relative;
    border-radius: 2rem;
  }
  .team-content-detail p {
    margin: 0;
  }
  .team-content-image img {
    width: 100%;
    height: 35rem;
    object-fit: cover;
    border-radius: 2rem;
  }
  .team-social-icon {
    position: relative;
  }
  .social-icon {
    width: 4rem;
    height: 4rem;
    border-radius: 50%;
    background-color: var(--site-primary-color);
    font-size: 2rem;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    color: var(--site-alt-text-color);
    transition: all 500ms ease;
  }
  .team-social-icon:hover .social-icon {
    background-color: var(--site-secondary-color);
  }
  .social-icon:after {
    display: inline-block;
    content: "+";
    transition: 300ms ease;
  }
  .team-social-icon:hover .social-icon:after {
    content: "-";
  }
  .social-icons-list {
    position: absolute;
    top: 100%;
    right: 0;
    z-index: 3;
    margin: 0;
    opacity: 0;
    padding-top: 1.4rem;
    transform: scaleY(0);
    transform-origin: center;
    transform-style: preserve-3d;
    transition: all 0.4s linear;
    transform-origin: top center;
  }
  .social-icons-list a {
    width: 4rem;
    height: 4rem;
    display: flex;
    color: var(--site-alt-text-color);
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    font-size: 1.4rem;
    transition: all 500ms ease;
  }
  .social-icons-list a + a {
    margin-top: 0.8rem;
  }
  .social-icons-list a:nth-child(1) {
    background-color: #1877f2;
  }
  .social-icons-list a:nth-child(2) {
    background-color: #000000;
  }
  .social-icons-list a:nth-child(3) {
    background-color: #e1306c;
  }
  .social-icons-list a:nth-child(4) {
    background-color: #e60023;
  }
  .team-social-icon:hover .social-icons-list {
    opacity: 1;
    transform: scaleY(1);
  }
`

export default TeamStyle
