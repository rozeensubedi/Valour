const { default: styled } = require("styled-components")

const FaqStyle = styled.section`
  .faq-image img {
    border-radius: 2rem;
    width: 100%;
    object-fit: cover;
  }
  .faq-image.faq-image-one img,
  .faq-image.faq-image-three img {
    height: 30rem;
    border: 0.5rem solid #fff;
  }
  .faq-image.faq-image-two img {
    height: 60rem;
    clip-path: polygon(0 0, 100% 23%, 100% 100%, 0% 100%);
  }
  .faq-image.faq-image-one{
  
  }
  
  .faq-image.faq-image-two {
    margin: 0 5rem;
  }
`

export default FaqStyle
