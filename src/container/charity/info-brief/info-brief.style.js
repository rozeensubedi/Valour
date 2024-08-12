import styled from "styled-components";

const InfoBriefStyle = styled.section`
background: #000;
color: #fff;

.column{
align-self: center;
text-align: center;
}
p{
margin: 0;
color: #686868;
font-weight: 400;
}
@media only screen and (max-width: 991px) {
.info-brief-item{
margin-bottom: 3rem;
}
}
`;

export default InfoBriefStyle