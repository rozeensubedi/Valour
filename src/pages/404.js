import React from "react"
import { Link } from "gatsby"
import '../common/assets/css/index.css';

import '../common/assets/css/404.css.js';
import ErrorPageStyleWrapper from "../common/assets/css/404.css.js";

const NotFoundPage = () => (

 <ErrorPageStyleWrapper>
   <div className="error-wrapper">
    <h1>404: Not Found</h1>
    <p>You just hit a route that doesn&#39;t exist... the sadness.</p>
    <Link to="/">Go home</Link>
  </div>
 </ErrorPageStyleWrapper>
)

export default NotFoundPage
