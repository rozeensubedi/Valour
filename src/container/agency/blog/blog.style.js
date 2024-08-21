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
`;
export default BlogStyle