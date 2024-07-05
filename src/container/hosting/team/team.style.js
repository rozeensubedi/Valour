import styled from "styled-components"

const TeamSectionWrapper = styled.section`
  .site-section.site-team-section {
    padding-top: 10rem;
  }
  .team-section-content {
    position: relative;
  }
  .team-section-content:after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    z-index: -1;
    transition: all 0.4s linear;
  }
  .team-section-content:hover:after {
    top: -0.3rem;
    left: 0.3rem;
    box-shadow: 0.7rem -0.7rem 0 0 var(--site-primary-color);
  }
  .team-section-image img {
    width: 100%;
    height: 45rem;
    object-fit: cover;
  }
  .team-section-detail {
    background-color: white;
    position: absolute;
    bottom: 0;
    left: 0;
    width: 90%;
    padding: 1rem 2rem 0 1rem;
  }
  .team-section-content .team-section-detail {
    display: flex;
    gap: 2rem;
    align-items: center;
    justify-content: space-between;
  }
  .team-share-icon {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    cursor: pointer;
    background-color: var(--site-primary-color);
  }
  .team-share-icon .share-icons {
    position: absolute;
    bottom: 5rem;
  }

  .team-share-icon .share-icons ul {
    display: flex;
    list-style: none;
    flex-direction: column-reverse;
    gap: 1.5rem;
    background-color: var(--site-bg-color);
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
    padding: 1.2rem;
    margin: 0;
    transform: scale(0);
    transition: all 0.4s linear;
    transform-origin: bottom center;
    -webkit-transition-delay: 300ms;
    -moz-transition-delay: 300ms;
    -ms-transition-delay: 300ms;
    -o-transition-delay: 300ms;
    transition-delay: 300ms;
  }
  .team-share-icon:hover {
    background-color: var(--site-secondary-color);
  }
  .team-share-icon:hover .share-icons ul {
    transform: scale(1);
  }
`

export default TeamSectionWrapper
