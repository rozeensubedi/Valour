import * as React from "react"
import Box from "@mui/material/Box"
import Modal from "@mui/material/Modal"
import LRFormStyle from "./login-register-form.style"
import ModalFormWrapper from "./modal-form-wrapper"

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  overflow: "scroll",
  transform: "translate(-50%, -50%)",
  width: "90%",
  height: "90%",
  boxShadow: 24,
  overflowX: "hidden",
}

export default function BasicModal({ buttonClass }) {
  const [open, setOpen] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState("login")
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  const changeForm = (button, clickedFrom) => {
    let line = document.querySelector(`.tab-line-active`)
    let loginRegisterWrapper = document.querySelector(`.login-register-wrapper`)
    let tab1 = document.querySelector(`.tab-1`)
    let tab2 = document.querySelector(`.tab-2`)

    if (window.innerWidth < 900) {
      if (clickedFrom === "login" && activeTab !== "login") {
        line.style.left = "0"
        loginRegisterWrapper.style.marginLeft = "0%"
        tab2.style.color = "red !important"
        setActiveTab("login")
      } else if (clickedFrom === "register" && activeTab !== "register") {
        line.style.left = "50%"
        loginRegisterWrapper.style.marginLeft = "-100%"
        tab1.style.color = "red !important"
        setActiveTab("register")
      } else {
        return
      }
    } else {
      if (clickedFrom === "login" && activeTab !== "login") {
        line.style.left = "0"
        loginRegisterWrapper.style.marginLeft = "0"
        tab2.style.color = "red !important"
        setActiveTab("login")
      } else if (clickedFrom === "register" && activeTab !== "register") {
        line.style.left = "200px"
        loginRegisterWrapper.style.marginLeft = "-400px"
        tab1.style.color = "red !important"
        setActiveTab("register")
      }
    }
    button.style.color = "var(--site-primary-color) !important"
  }

  return (
    <>
      <button
        className={buttonClass}
        onClick={handleOpen}
        aria-current="page"
        aria-label="Client Area"
      >
        Login
      </button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <LRFormStyle>
            <div className="form-wrapper form-user-access">
              <div className="section-one"></div>
              <div className="section-two">
                <h2 className="mb-30">Valour </h2>
                <div className="tabs-area">
                  <button
                    onClick={e => {
                      changeForm(e.target, "login")
                    }}
                    className="tab-1 button-transparent"
                  >
                    LOGIN
                  </button>
                  <button
                    onClick={e => {
                      changeForm(e.target, "register")
                    }}
                    className="tab-2 button-transparent"
                  >
                    REGISTER
                  </button>
                </div>
                <div className="tab-line mb-20">
                  <div className="tab-line-active"></div>
                </div>

                <div className="login-register-area">
                  <div className="login-register-wrapper">
                    <ModalFormWrapper>
                      <form
                        onSubmit={e => {
                          e.preventDefault()
                        }}
                      >
                        <label htmlFor="email" style={{ position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', border: 0 }}>
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          id="email"
                          placeholder="Enter your email"
                        />
                        <label htmlFor="password" style={{ position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', border: 0 }}>
                          {" "}
                          Password
                        </label>
                        <input
                          type="password"
                          name="password"
                          id="password"
                          placeholder="Enter your password"
                        />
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
                            className="button button-medium"
                            type="submit"
                            value="LOGIN"
                          />
                          <button className="button-transparent">
                            Forget Password
                          </button>
                        </div>
                      </form>
                    </ModalFormWrapper>

                    <ModalFormWrapper>
                      <form
                        onSubmit={e => {
                          e.preventDefault()
                        }}
                      >
                        <label htmlFor="name" style={{ position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', border: 0 }}>
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          id="name"
                          placeholder="Enter your full name"
                        />
                        <label htmlFor="email" style={{ position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', border: 0 }}>
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          id="email"
                          placeholder="Enter your email"
                        />
                        <label htmlFor="password" style={{ position: 'absolute', width: '1px', height: '1px', margin: '-1px', padding: 0, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', border: 0 }}>
                          Password
                        </label>
                        <input
                          type="password"
                          name="password"
                          id="password"
                          placeholder="Enter your password"
                        />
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
                          <button className="button-transparent">
                            Forget Password
                          </button>
                        </div>
                      </form>
                    </ModalFormWrapper>
                  </div>
                </div>
              </div>
            </div>
          </LRFormStyle>
        </Box>
      </Modal>
    </>
  )
}
