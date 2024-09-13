import styled from "styled-components"

const LRFormStyle = styled.div`
  width: 100%;
  height: 100%;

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
    background-color: #fff;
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
    max-width: 40rem;
    justify-content: space-between;
  }
  .tab-line {
    position: relative;
    background-color: #eaeaea;
    height: 0.2rem;
    max-width: 40rem;
  }
  .tab-line-active {
    position: absolute;
    width: 20rem;
    height: 0.2rem;
    background-color: var(--site-primary-color);
    top: 0;
    left: 0;
    transition: all 0.2s ease;
  }
  .tabs-area > * {
    width: 50%;
    margin-right: 0.1rem;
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
    max-width: 40rem;
    width: 40rem;
    overflow-x: hidden;
    color: rgba(52, 61, 72, 0.8);
  }
  .login-register-wrapper {
    display: flex;
    width: 80rem;
    transition: margin 0.5s ease-in;
  }
  .form-area-wrapper {
    width: 40rem;
    max-width: 40rem;
    min-height: 56rem;
    padding: 1.5rem;
  }
  .sign-with-google {
    font-weight: 700;
    margin-bottom: 4.5rem;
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
    background: transparent;
    border-color: #eaeaea;
    padding: 1rem 0 !important;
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
