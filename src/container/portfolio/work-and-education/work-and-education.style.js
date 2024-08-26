import styled from "styled-components"

const WorkAndEducationStyle = styled.section`
  h3 {
    text-align: center;
  }
  h4 {
    font-weight: 800;
  }
  .education-item,
  .name-wrapper {
    display: flex;
  }
  .education-item {
    gap: 2rem;
    align-items: center;
    margin-bottom: 100px;
  }
  .year-box {
    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
    padding: 2rem;
    border-radius: 1.2rem;
    position: relative;
    z-index: 10;
    transition: all 0.5s ease-in-out;
  }
  .year-box:hover {
    background: var(--site-primary-color);
  }
  .year-box span {
    font-size: var(--site-font-size-medium);
  }
  .year-box:nth-last-child(n + 2)::after {
    height: 100px;
    width: 1px;
    background: #000;
    content: "";
    display: block;
    position: absolute;
    bottom: -100px;
    left: 50%;
  }
  .education-item:last-child .year-box::after {
    display: none;
  }
  .name-wrapper {
    flex-direction: column;
    align-items: flex-start;
  }
  .institute-name {
    font-size: var(--site-font-size-small);
    font-weight: 600;
    letter-spacing: 0.5rem;
  }
  .education {
    font-size: var(--site-font-size-small);
  }
`

export default WorkAndEducationStyle
