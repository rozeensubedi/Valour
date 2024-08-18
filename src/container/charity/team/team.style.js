import styled from "styled-components";

const TeamStyle = styled.section`
  .team-content-detail {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: var(--site-tertiary-bg-color);
    padding: 1.5rem 3rem;
    border-radius: 1.5rem;
  }
  .team-content-detail p {
    margin: 0;
  }
  .team-content-image img {
    width: 100%;
    height: 35rem;
    object-fit: cover;
    border-radius: 1.5rem;
  }
  .team-social-share span {
    width: 4rem;
    height: 4rem;
    border-radius: 50%;
    background-color: var(--site-primary-color);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.2rem;
  }
`

export default TeamStyle