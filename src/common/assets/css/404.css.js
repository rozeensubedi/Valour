import styled from 'styled-components';

const ErrorPageStyleWrapper = styled.div`
background-color: #8383ef;
  height: 100vh;
  width: 100vw;
  
  .error-wrapper{
  height: 100%;
  widht: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    color: #fff;
  }
    h1{
    font-size: 6rem;
    }
    p, a{
    font-size: 3rem;
    }
    a{
    text-decoration: underline;
    line-height: 15px;
    }

`;

export default ErrorPageStyleWrapper;
