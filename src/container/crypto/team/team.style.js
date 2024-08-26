const { default: styled } = require("styled-components")

const TeamStyle = styled.div`
  .team-content-detail:hover .team-image-content:before {
    opacity: 1;
  }
  .team-content-detail:hover .team-image-content img {
    filter: grayscale(0);
  }
`

export default TeamStyle
