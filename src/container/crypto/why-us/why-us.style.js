import styled from "styled-components"

const WhyUsStyle = styled.section`
  text-align: center;
  color: #fff;
  .why-us-containers {
    position: relative;
  }
  .column{
  align-self: flex-start;
  }
  .why-us-details-1 {
    background-color: var(--site-seconadary-bg-color);
    border-radius: 20px;
    text-align: left;
    padding: 5rem 0 0 5rem;
    color: #fff;
  }
  h4 {
    color: #fff;
    padding: 0;
  }

  img {
    width: 100%;
    border-radius: 2rem 0;
    margin-top: 1rem;
  }

  .why-us-details-2 {
    min-height: 20rem;
    background-color: var(--site-seconadary-bg-color);
    border-radius: 2rem;
    text-align: start;
    padding: 2rem;

  }
    .why-us-details-2 > p{
    color: #fff;
    }


  .why-us-details-3 {
     position: absolute;
    width: 100%;
    right: -25rem;
    bottom: -6rem;

  }

  .why-us-details-container {
    width: 55%;
    background-color: #0a0a11;
    border: 10px solid var(--site-bg-color);
    border-radius: 20px;
    text-align: start;
    padding: 20px;
  }

  .why-us-details-container h4 {
    color: #fff;
  }
    @media only screen and (max-width: 1100px) {
    .why-us-details-3{
    position: relative;
    right: 0;
    bottom :0;
    width: 100%;
    }
    .why-us-details-container{
    min-width: 100%;
    padding: 2rem;
    }
    }
  
`

export default WhyUsStyle
