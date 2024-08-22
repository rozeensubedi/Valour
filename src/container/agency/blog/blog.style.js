import styled from "styled-components";

const BlogStyle = styled.section`
.blog-item , .blog-item img{
border-radius: 1.2rem;
}
.blog-item{
box-shadow: 0px 0px 0px 0px rgba(0,0,0,0.5);
position: relative;
}
.blog-title{
font-weight: 400;
}
.blog-item-content{
position: absolute;
bottom: 2.5rem;
padding: 2rem;
width: 100%;
color: #fff;
background: #FFFFff00;
}
.read-more{
display: flex;
align-items: center;
gap: 0.5rem;
}
.swiper{
padding-top: 8rem;
}
.arrow-btn{
position: absolute;
top: 5px;
right: 5px;
}
.arrow-btn > button{
    padding: 1rem !important;
background: #000;
margin: 0 0.5rem ;
border-radius: 50%;
}
.overlay-blog-item{
position: absolute;
content: "";
background: rgba(0,0,0,0.4);
top: 0;
left: 0;
width: 100%;
height: 100%;
}
.blog-item-content > span{
color: var(--site-text-color);
}
.read-more{
color: #fff;
}
`;
export default BlogStyle