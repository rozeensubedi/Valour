import styled from "styled-components"

const FaqStyleWrapper = styled.section`
  padding-top: 100px;
  .accordian-item {
    border: none;
    padding: 0;
    margin-bottom: 10px;
  }
  .accordian-title {
    border-bottom: 1px solid #d9d9d9;
    padding: 0;
    min-height: 100%;
    background: none;
    cursor: pointer;
  }
    .accordian-title:hover, .Mui-expanded.accordian-title{
      border-bottom: 1px solid #333;
    }
  .accordian-title .MuiAccordionSummary-content {
    display: flex;
    justify-content: space-between;
    padding: 0;
    margin: 0;
    min-height: 100%;
    padding: 10px;
    font-weight: 800;
    font-size: 18px;
  }
  .accordian-content {
    font-size: 18px;
    font-weight: 400;
    padding: 10px;
  }
`

export default FaqStyleWrapper
