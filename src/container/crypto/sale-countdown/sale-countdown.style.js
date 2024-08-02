import styled from "styled-components";

const SaleCountdownStyle = styled.section`
background: #0A0A11;
color: #fff;
.countdown-wrapper{
background: #14141B;
padding: 5rem 3rem;
border-radius: 2.5rem;
border: 1px solid #262933;
text-align: center;
width: 80%;
}
.timer-day{
display: flex;
align-items: center;
gap: 3rem;
}
.timer-day > div{
display: flex;
align-items: center;
}
span{
display: inline;
}
.countdown-timer{
display: flex;
justify-content: space-between;
align-items: center;
}

.number{
font-size: var(--site-font-size-medium);
display: inline;
}
.divider{
font-size: var(--site-font-size-big);
display: inline;
}

`;
export default SaleCountdownStyle;