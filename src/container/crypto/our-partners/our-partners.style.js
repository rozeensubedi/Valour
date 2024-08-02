import styled from "styled-components"

const OurPartnersStyle = styled.section`
  background: #0a0a11;
  color: #fff;
  text-align: center;
  .our-partner-item {
    border: 1px solid #21294d;
    border-radius: 32px;
    max-width: 289px;
    height: 202px;
    background: #080b18;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    overflow: hidden;
    position: relative;
    margin: 0 15px;
    z-index: 1;
  }
    h4{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    }
  .our-partner-item span {
    font-weight: 500;
    color: #fff;
    letter-spacing: 0.01px;
    text-transform: capitalize;
    display: block;
    padding-top: 22px;
  }
  .our-partner-item:before {
    position: absolute;
    bottom: -59.5%;
    right: -36%;
    content: "";
    height: 192px;
    width: 192px;
    filter: blur(32px);
    background: radial-gradient(
      34.71% 34.71% at 56.45% 63.48%,
      #8a6cff 23.4400004148%,
      #8a6cff 72.9200005531%
    );
    opacity: 0.2;
    transition: 0.3s;
    z-index: -1;
  }
  .our-partner-item:hover:before,
  .our-partner-item:hover:after {
    opacity: 1;
  }
  .our-partner-item:after {
    position: absolute;
    top: -59.5%;
    left: -36%;
    content: "";
    height: 192px;
    width: 192px;
    filter: blur(32px);
    background: radial-gradient(
      34.71% 34.71% at 56.45% 63.48%,
      #8a6cff 23.4400004148%,
      #8a6cff 72.9200005531%
    );
    opacity: 0.2;
    transition: 0.3s;
    z-index: -1;
  }
`
export default OurPartnersStyle
