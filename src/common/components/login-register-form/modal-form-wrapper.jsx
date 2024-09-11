import React from "react"
import { FcGoogle } from "react-icons/fc"

function ModalFormWrapper({ children }) {
  return (
    <div className="form-area-wrapper">
      <h3 className="site-title site-title-big ">Welcome Folk</h3>
      <p>
        Welcome to Mate Family. Please login with your personal account
        information letter.
      </p>
      <a href="/" className="button-big sign-with-google">
        <FcGoogle size={30} />
        <span>Sign In With Google</span>
      </a>

      {children}
    </div>
  )
}

export default ModalFormWrapper
