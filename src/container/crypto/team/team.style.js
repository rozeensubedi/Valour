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

 
  @media only screen (min-width: 1201px) and (max-width: 1600px) {
    .team-content-detail {
      padding-left: 2rem;
      padding-right: 2rem;
    }
  }
`

export default TeamStyle
