import * as React from "react"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Modal from "@mui/material/Modal"
import "../assets/css/login-register.css"
import { FcGoogle } from "react-icons/fc";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  overflow: "scroll",
  transform: "translate(-50%, -50%)",
  width: "100%",
  height: "100%",
  bgcolor: "black",
  boxShadow: 24,
}

export default function BasicModal() {
  const [open, setOpen] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState("login")
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  const changeForm = (button, clickedFrom) => {
    console.log(activeTab)
    let line = document.querySelector(`.tab-line-active`)
    let loginRegisterWrapper = document.querySelector(`.login-register-wrapper`)
    let tab1 = document.querySelector(`.tab-1`)
    let tab2 = document.querySelector(`.tab-2`)

    if (window.innerWidth < 900) {
      if (clickedFrom == "login" && activeTab != "login") {
        line.style.left = "0"
        loginRegisterWrapper.style.marginLeft = "0%"
        tab2.style.color = "red !important"
        setActiveTab("login")
      } else if (clickedFrom == "register" && activeTab != "register") {
        line.style.left = "50%"
        loginRegisterWrapper.style.marginLeft = "-100%"
        tab1.style.color = "red !important"
        setActiveTab("register")
      } else {
        return
      }
    } else {
      if (clickedFrom == "login" && activeTab != "login") {
        line.style.left = "0"
        loginRegisterWrapper.style.marginLeft = "0"
        tab2.style.color = "red !important"
        setActiveTab("login")
      } else if (clickedFrom == "register" && activeTab != "register") {
        line.style.left = "200px"
        loginRegisterWrapper.style.marginLeft = "-400px"
        tab1.style.color = "red !important"
        setActiveTab("register")
      }
    }
    button.style.color = "var(--site-primary-color) !important"
  }

  return (
    <div>
      <Button className="navbar-button-wrapper" onClick={handleOpen}>
      <a onClick={(e)=>{e.preventDefault()}} aria-current="page" aria-label="Client Area" class="" >Login</a>
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className="form-wrapper form-user-access">
            <div className="section-one"></div>
            <div className="section-two">
              <h2 className="mb-30">Valour </h2>
              <div className="tabs-area">
                <button
                  onClick={e => {
                    changeForm(e.target, "login")
                  }}
                  className="tab-1"
                >
                  LOGIN
                </button>
                <button
                  onClick={e => {
                    changeForm(e.target, "register")
                  }}
                  className="tab-2"
                >
                  REGISTER
                </button>
              </div>
              <div className="tab-line mb-20">
                <div className="tab-line-active"></div>
              </div>

              <div className="login-register-area">
                <div className="login-register-wrapper">
                  <div className="login-wrapper">
                    <h3 className="site-title site-title-big ">Welcome Folk</h3>
                    <p>
                      Welcome to Mate Family. Please login with your personal
                      account information letter.
                    </p>
                    <div className="sign-with-google">
                    <FcGoogle size={30}/>
                    <span>Sign In With Google</span>
                    </div>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                      }}
                    >
                      <label htmlFor="email">
                        <input
                          type="email"
                          name="email"
                          id="email"
                          placeholder="Enter your email"
                        />
                      </label>
                      <label htmlFor="password">
                        <input
                          type="password"
                          name="password"
                          id="password"
                          placeholder="Enter your password"
                        />
                      </label>
                      <label htmlFor="remember-me">
                        <input
                          type="checkbox"
                          name="remember-me"
                          id="remember-me"
                        />
                        Remember Me
                      </label>
                      <div className="button-wrapper">
                        <input
                          className="login-btn"
                          type="submit"
                          value="LOGIN"
                        />
                        <button className="forgot-password">
                          Forget Password
                        </button>
                      </div>
                    </form>
                  </div>
                  <div className="register-wrapper">
                    <h3 className="site-title site-title-big">Welcome Folk</h3>
                    <p>
                      Welcome to Mate Family. Please login with your personal
                      account information letter.
                    </p>
                    <div className="sign-with-google">
                    <FcGoogle size={30}/>
                    <span>Sign In With Google</span>                    </div>
                    <form>
                      <label htmlFor="name">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Enter your full name"
                      />
                      </label>
                      <label htmlFor="email">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Enter your email"
                      />
                      </label>
                     <label htmlFor="password">
                     <input
                        type="password"
                        name="password"
                        id="password"
                        placeholder="Enter your password"
                      />
                     </label>
                        <label htmlFor="remember-me">
                        <input
                          type="checkbox"
                          name="remember-me"
                          id="remember-me"
                        />
                        Remember Me
                      </label>
                      <div className="button-wrapper">
                        <input
                          type="submit"
                          className="login-btn"
                          value="LOGIN"
                        />
                        <button className="forgot-password">
                          Forget Password
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Box>
      </Modal>
    </div>
  )
}
