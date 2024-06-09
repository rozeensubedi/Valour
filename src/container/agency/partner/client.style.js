import styled from "styled-components"

export const ClientWrapper = styled.div`
  #our-clients .column-3 img {
    box-shadow: 0 0 2rem rgba(0, 0, 0, 0.1);
  }
  .client-right-content {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 20px;
    padding: 40px 0;
  }
  .first-row {
    display: flex;
    align-items: center;
    gap: 18px;
    transform: translateX(-100%);
    animation: client-3-slide-1 10s infinite linear;
  }
  .second-row {
    display: flex;
    align-items: center;
    gap: 18px;
    justify-content: end;
    animation: client-3-slide-2 10s infinite linear;
  }
  .column-row-small .column-3:nth-child(odd) img {
    background: #4fa1e4;
  }
  .column-row-small .column-3:nth-child(even) img,
  .column-row-small .column-3:nth-child(5) img,
  .column-row-small .column-3:nth-child(7) img {
    background: #658cec;
  }
  .column-row-small .column-3:nth-child(6) img,
  .column-row-small .column-3:nth-child(8) img {
    background: #4fa1e4;
  }

  .client-items {
    flex: 0 0 auto;
    width: 264px;
    height: 125px;
    border-radius: 14px;
    border: 1px solid #fff;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    padding: 15px;
    background: #000;
    // box-shadow: 0 0 2rem rgba(0, 0, 0, 0.1);
    transition: 400ms var(--cube-1);
  }
  .client-right-content .first-row .client-items:nth-child(odd),
  .client-right-content .second-row .client-items:nth-child(even) {
    background: #4fa1e4;
  }
  .client-right-content .first-row .client-items:nth-child(even),
  .client-right-content .second-row .client-items:nth-child(odd) {
    background: #658cec;
  }

  @keyframes client-3-slide-1 {
    0% {
      transform: translateX(0%);
    }
    100% {
      transform: translateX(-100%);
    }
  }
  @keyframes client-3-slide-2 {
    0% {
      transform: translateX(0%);
    }
    100% {
      transform: translateX(100%);
    }
  }
`
