import styled from "styled-components"

const IgItemShowcaseStyle = styled.div`
  .ig-item-showcase {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    padding: 12px 0;
  }
  .ig-image-wrapper {
    display: inline-block;
    width: 100%;
    vertical-align: top;
    zoom: 1;
    margin: 0 !important;
    text-decoration: none;
    opacity: 1;
    overflow: hidden;
    transition: all 0.5s ease;
  }
  img {
    height: 203px;
    border-radius: 16px;
    display: block;
    object-fit: cover;
  }
  
`

export default IgItemShowcaseStyle
