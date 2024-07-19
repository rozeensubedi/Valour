import styled from "styled-components"

const EventItemBgImageWithLinkStyle = styled.div`
  .event-item-bg-image-with-link {
    position: relative;
    padding: 15px;
    width: 33.33%;
  }

  img {
    height: 100%;
    width: 100%;
    filter: brightness(0.3);
  }
  .event-item-content {
    position: absolute;
    top: 30px;
    color: #fff;
    padding: 40px;
    height: 100%;
    width: 100%;
    text-align: center;
  }
  h3,
  a {
    color: #fff;
  }
`
export default EventItemBgImageWithLinkStyle
