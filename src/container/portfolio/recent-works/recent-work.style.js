import styled from "styled-components"

const RecentWorkStyle = styled.section`
  text-align: center;
  .tab-container {
    border-radius: 3rem;
    padding: 0.5rem;
    background: transparent;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 37%;
    margin: auto;
  }
    .column-4{
    text-align: right;
    }
  .tab-container button {
    background: transparent;
    color: #000;
    border: none;
  }
  .recent-work-item-content svg {
    transform: rotate(0deg);
    transition: transform 0.5s ease-in-out;
  }
    .recent-work-item{
    position: relative;
    overflow: hidden;
        border-radius: 1.5rem;

    }

    .recent-work-item:hover.recent-work-item .recent-work-item-content{
    bottom: 0;
    }

  .recent-work-item:hover.recent-work-item .recent-work-item-content svg {
    transform: rotate(360deg);
  }
  .recent-work-item-paragraph {
    font-size: var(--site-font-size-small);
    font-weight: 400;
  }
  .recent-work-item-content {
    padding: 1.5rem;
    border-radius: 1.5rem;
    background: var(--site-primary-color);
    position: absolute;
    bottom: -150px;
    right: 0;
    width: 100%;
    transition: all 0.4s ease-in;
  }
`

export default RecentWorkStyle
