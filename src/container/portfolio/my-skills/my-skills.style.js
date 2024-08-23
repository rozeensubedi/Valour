import styled from "styled-components";

const MySkillsStyle = styled.section`
text-align: center;
.skill-box{
padding: 2rem 3rem;
border: 4px solid var(--site-primary-color);
background: var(--site-secondary-color);
border-radius: 1.5rem;
cursor: pointer;
transition: background 0.3s linear;
}
.skill-item:hover.skill-item .skill-box{
background: var(--site-primary-color);

}
.skill-box {
display: flex;
flex-direction: column;
align-items: center;
}
.skill-box img{
height: 100px ;
width: 100px;
}
.skill-box span{
font-size: var(--site-font-size-big);
font-weight: 400;
color: #e4e4e4;
}
`;

export default MySkillsStyle;