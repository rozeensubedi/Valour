import styled from "styled-components"

const TeamStyle = styled.div`
  .site-section.site-team-section {
    padding-top: 5rem;
    padding-bottom: 5rem;
  }
  .team-section-content img {
    width: 100%;
    height: 30rem;
    object-fit: cover;
  }
  .team-section-content {
    border-radius: 2rem;
    box-shadow: 4px 2px 12px 1px #cccccc96;
    overflow: hidden;
  }
  .team-social-link {
    display: flex;
    gap: 2rem;
    justify-content: center;
    align-items: center;
    margin: 0;
    list-style: none;
    margin: 2rem 0;
  }
  .team-social-link a {
    display: flex;
    gap: 2rem;
    justify-content: center;
    align-items: center;
    width: 3.5rem;
    height: 3.5rem;
    color: var(--site-alt-text-color);
    border-radius: 50%;
    background-color: var(--site-secondary-color);
  }
  .team-social-link svg {
    width: 1.5rem;
    height: 1.5rem;
    color: var(--site-alt-text-color);
  }
  .team-sub-title {
    position: relative;
    display: inline-block;
    font-size: 1.4rem;
    color: var(--site-alt-text-color);
    font-weight: 500;
    padding: 1rem 3rem;
    background: var(--site-secondary-color);
    border-bottom-left-radius: 8px;
    border-bottom-right-radius: 8px;
    margin-bottom: 2rem;
  }
  .team-content-detail {
    padding-bottom: 3rem;
  }
  .team-section-slider .swiper {
    padding: 1rem 1rem 6rem;
  }
  @media only screen and (min-width: 768px) {
    .site-team-section .column-4 {
      align-self: center;
      text-align: end;
    }
  }
`
export default TeamStyle
