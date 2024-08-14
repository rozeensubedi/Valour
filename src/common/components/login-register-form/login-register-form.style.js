import styled from "styled-components"

const LRFormStyle = styled.div`
  min-height: 100%;
  width: 100%;
  height: 150%;

  .section-one {
    background: linear-gradient(
      194deg,
      var(--site-primary-color) 10%,
      var(--site-secondary-color) 100%
    );
  }
  .form-user-access {
    display: flex;
    width: 100%;
    min-height: 100%;
    background-color: white;
    border-radius: 0.5rem;
  }
  button {
    color: #000;
  }
  button:hover {
    color: #000;
  }

  .form-user-access > * {
    width: 50%;
    min-height: 100%;
  }

  .tabs-area {
    display: flex;
    width: 400px;
    justify-content: space-between;
  }

  .tab-line {
    position: relative;
    background-color: #eaeaea;
    height: 2px;
    width: 400px;
  }

  .tab-line-active {
    position: absolute;
    width: 200px;
    height: 2px;
    background-color: var(--site-primary-color);
    top: 0;
    left: 0;
    transition: all 0.2s ease;
  }

  .tabs-area > * {
    width: 50%;
    margin-right: 1px;
    padding-bottom: 1rem;
  }

  h3 {
    font-weight: 700;
  }

  p {
    color: rgba(52, 61, 72, 0.8);
    line-height: 2.6rem;
    font-weight: 400;
  }

  .form-user-access .section-two {
    padding: 5.6rem;
  }

  .login-register-area {
    max-width: 400px;
    width: 400px;
    overflow-x: hidden;
  }

  .login-register-wrapper {
    display: flex;
    width: 800px;
    transition: margin 0.5s ease-in;
  }

  .form-area-wrapper {
    width: 400px;
    max-width: 400px;
    min-height: 56rem;
    padding: 1.5rem;
  }

  .sign-with-google {
    font-weight: 700;
    margin-bottom: 45px;
    box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 15px;
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    color: #000;
  }

  .form-user-access input[type="email"],
  .form-user-access input[type="text"],
  .form-user-access input[type="password"] {
    border-width: 0 0 0.2rem 0;
    border-style: solid;
    border-color: #eaeaea;
    padding: 1rem !important;
    display: block;
    width: 100%;
    margin: 1rem 0 2rem !important;
    border-radius: 0px;
  }

  ::placeholder {
    font-size: var(--site-font-size-normal);
  }

  input[type="checkbox"] {
    margin-right: 1rem !important;
    margin-bottom: 2rem !important;
    display: inline-block;
  }

  label {
    display: flex !important;
    align-items: flex-start;
  }



  /* Mobile */

  @media only screen and (max-width: 991px) {
    .form-user-access .section-one {
      display: none;
    }

    .form-user-access .section-two,
    .login-register-area {
      width: 100%;
    }

    .login-register-area,
    .form-area-wrapper {
      width: 100%;
      max-width: 100%;
    }

    .login-register-wrapper {
      width: 200%;
    }

    .tabs-area {
      width: 100%;
    }

    .tab-line {
      width: 100%;
    }

    .tab-line-active {
      width: 50%;
    }
  }
`

export default LRFormStyle
