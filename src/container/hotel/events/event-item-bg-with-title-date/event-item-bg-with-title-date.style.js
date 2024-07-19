import styled from "styled-components"

const EventItemBgWithTitleDataStyle = styled.div`
width: 33.33%;
  overflow: hidden;
  padding: 1.5rem;

 .event-item-bg-with-title-date{
  width: 100%;
  position: relative;
 }
  .event-item-date {
    font-size: 1.1rem;
    border-left-color: #fff;
    letter-spacing: 0.4rem;
    color: #fff;
    line-height: 1em;
    text-transform: uppercase;
    border-left-style: solid;
    border-width: 2px;
    padding-left: 15px;
    margin: 0px !important;
  }
    img{
    height: auto;
    width: 100%;
    }
  .event-item-content {
    position: absolute;
    background: -webkit-linear-gradient(top, #1c1c1c00 40%, #1c1c1ccc 100%);
    width: 100%;
    height: 100%;
    bottom: 0;
    left: 0;
    padding: 40px;
    color: #fff;
  }
    .event-item-content-wrapper{
      position: absolute;
      bottom: 40px;
    }
`
export default EventItemBgWithTitleDataStyle
