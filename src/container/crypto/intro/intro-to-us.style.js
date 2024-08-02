import styled from "styled-components"

const IntroToUsStyle = styled.section`
  padding: 6rem 0 3rem;

  .intro-content {
    font-size: var(--site-font-size-small);
    letter-spacing: -0.2px;
    color: #777e90;
  }
  .intro-section h4 {
    text-transform: none;
    display: flex;
    align-items: center;
    font-weight: 400;
    font-style: normal;
    line-height: 1.2;
    gap: 1rem;
  }
  .intro-section p {
    letter-spacing: -0.3px;
    color: #777e90;
  }
.intro-section span{
    background-color: var(--site-primary-color);
    height: 3rem;
    width: 3rem;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 1.5rem;
}
    .intro-to-us-section-one{
    height: 100%;
    width: 100%;
    padding: 1rem;
    }
    .intro-to-us-section-one > img{
    box-shadow: 0 14px 64px -48px hsla(0, 0%, 6%, .1);
    height: 100%;
    width: 100%;
    object-fit:contain;
}
    .explore-more{
    border-radius: 9rem;
    }
`

export default IntroToUsStyle
