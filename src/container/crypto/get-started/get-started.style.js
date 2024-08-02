import styled from "styled-components"

const GetStartedStyling = styled.section`
  background: #0a0a11;
  color: #fff;
  padding: 6rem 0 3rem;
  text-align: left;
  .starting-container-1,
  .starting-container-2 {
    background: transparent;
    padding: 3rem;
    border-radius: 2.5rem;
    border: 0.1rem solid #262933;
  }
  .starting-container-2 {
    border: 1px solid #262933;
    background-color: #14141b;
    border-radius: 20px;
    padding: 0 !important;
  }
  .starting-container-2 img {
    width: 100%;
    border-top-right-radius: 2rem;
    border-top-left-radius: 2rem;
    object-fit: contain;
  }
    .starting-steps .column-row{
    align-items: center;
    }
    .starting-container-2 p{
    margin-bottom: 0;
    }
  .container-content {
    padding: 2.5rem;
  }
  h3 {
    text-align: center;
  }
  .starting-steps h4 {
    font-weight: 600;
    line-height: 1.2;
  }
  .starting-steps p {
    color: #888e9e;
    line-height: 1.7;
    font-weight: 300;
    font-size: var(--site-font-size-small);
  }
  .link-wrapper {
    text-align: center;
  }
  .icon-wrapper {
    height: 10rem;
    width: 10rem;
    border: 0.1rem solid #262933;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
    border-radius: 9rem;
  }
  .starting-steps a {
    margin-top: 0.8rem;
    color: #fff;
    background: transparent;
    border-radius: 0.5rem;
    font-weight: 600;
    transition: all ease 0.5s;
    padding: 1.4rem 4rem;
  }

//   Responsive

@media only screen and (max-width: 1200px) {
  .starting-container-1{
    border: none;
    
  }
    .link-wrapper{
    text-align: left;
    }
}
`
export default GetStartedStyling
