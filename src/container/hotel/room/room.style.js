import styled from "styled-components"

const RoomStyle = styled.section`
  .rooms-area {
    padding: 0 4rem;
  }
  @media only screen and (min-width: 1400px) {
    .rooms-area {
      padding-left: calc((100% - 130rem) / 2);
    }
  }
  @media only screen and (min-width: 991px) {
    .rooms-area {
      padding-right: 0;
      overflow: hidden;
    }
  }
`
export default RoomStyle
