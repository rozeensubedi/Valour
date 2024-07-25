import styled from "styled-components"

const IgItemShowcaseStyle = styled.div`
  .ig-item-showcase {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  @media only screen and (max-width: 500px) {
    .ig-item-showcase {
      grid-template-columns: repeat(1, 1fr);
    }
  }
`

export default IgItemShowcaseStyle
