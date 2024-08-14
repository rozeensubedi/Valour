import styled from "styled-components"

const TeamSectionWrapper = styled.section`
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
 
`

export default TeamSectionWrapper
