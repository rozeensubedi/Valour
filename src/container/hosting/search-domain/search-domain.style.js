import styled from "styled-components"

const SearchDomainStylingWrapper = styled.section`
  padding-top: 80px;
  padding-bottom: 80px;
  text-align: center;
  .search-domain-wrapper {
    max-width: 750px;
    text-align: center;
    margin: 0 auto;
  }
  form {
    display: flex;
    flex-wrap: wrap;
    background: #fff;
  }
  h2 {
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 30px;
    text-transform: capitalize;
  }
  form {
    border-radius: 30px;
    box-shadow: 0 0 30px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    margin-bottom: 20px;

  }
  form > input {
    background-color: #fff;
    border: none;
    height: 55px;
    padding-left: 20px;
    width: 63%;
    border-radius: 0;
    color: #0e314c;
    font-size: 14px;
    padding: 10px 15px;
    transition: 0.5s;
    display: block;
    line-height: 1.5;
    outline: none;
  }
  .domain-select {
    padding-right: 20px;
    width: 15%;
  }
  .domain-select select {
    border: none;
    cursor: pointer;
    height: 55px;
    padding: 0;
    width: 100%;
    outline: none;
    font-size: 20px;
    display: block;
    font-weight: 400;
    line-height: 1.5;
    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  }
  form button {
    background-color: var(--site-primary-color);
    cursor: pointer;
    border: none;
    border-radius: 30px;
    box-shadow: unset !important;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    height: 55px;
    outline: 0;
    padding: 15px 40px;
    text-transform: uppercase;
    transition: 0.5s;
    width: 22%;
  }
  .domain-list-pricing {
    display: flex;
    list-style-type: none;
    justify-content: space-between;
    padding: 0;
    margin: 30px 0 0;
    width: 100%;
    flex-wrap: wrap;
  }
  .domain-list-pricing li {
    border-right: 1px solid #eee;
    padding-right: 20px;
    display: block;
    font-weight: 500;
  }
    .domain-list-pricing li:last-child{
    border-right: none;
    }
    @media (max-width: 991px) {

  form > input{
  width: 70%;
  
  }
 .domain-select {
  width: 30%;
  }
  form button{
  width: 100%;
  }
}
`

export default SearchDomainStylingWrapper
