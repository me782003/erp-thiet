import React, { useState } from "react";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const StudentLogin = () => {
  const { currentUser, setUser, clearUser, isLoggedIn, hasRole } = useUser();
  const navigate = useNavigate();
  const [data, setData] = useState({});
  const [passwordVisible, setPasswordVisible] = useState(false);



  const userData = {
    email:"2021206@thiet.edu.eg",
    password:"30311071601811"
  }



  const togglePassword = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if(data.email !==userData.email || data.password !== userData.password){


      Swal.fire({
        icon: "error",
        title: '<span style="font-size:60px;">✖</span>', // big red X
        html: `
          <p style="font-size:18px; margin-top:10px;">
            هناك خطأ بالبيانات, لابد من مراجعة وحدة تكنولوجيا المعلومات
            <span style="font-size:22px;"> 😟 </span>
          </p>
        `,
        confirmButtonText: "OK",
        confirmButtonColor: "#3085d6",
        width: "400px",
      });


      return
    }
      
    setUser(data);
    navigate("/student");
    Swal.fire({
      title: " مرحبا كريم أحمد السيد عبدالقادر درويش😇",
      icon: "success",
      timer: 6000,
      showConfirmButton: false,
    });

  };

  return (
    <main className="py-4">
      <div className="login-box"></div>
      {/* /.login-box */}
      <div className="hold-transition login-page">
        <div className="container">
          <div className="row signup-container align-items-center">
            <div className="col-12 col-md-6 d-flex">
              <img
                src="https://erp.thiet.edu.eg/public/admin/dist/img/logo.png"
                alt="المعهد العالي للهندسة والتكنولوجيا بطنطا"
                title="المعهد العالي للهندسة والتكنولوجيا بطنطا"
                className="w-75 m-auto"
              />
            </div>
            <main className="col-12 col-md-6 d-flex flex-column align-items-center">
              <h1 className="heading-primary">تسجيل دخول طالب</h1>
              <p className="text-mute mt-3">
                أدخل بيانات الاعتماد الخاصة بك للوصول إلى حسابك.
              </p>

              <div className="login-wrapper">
                <div className="line-breaker">
                  <span className="line"></span>
                  <span className="line"></span>
                </div>
              </div>

              <form
                action="https://erp.thiet.edu.eg/student/login/store"
                method="post"
                className="signup-form !gap-[20px] md:!gap-[32px]"
                onSubmit={(e) => {
                  handleSubmit(e);
                  
                }}
              >
                <input
                  type="hidden"
                  name="_token"
                  value="yuVyOrrx8Ggnki9SBmrNBECPNCcYgBJgE0s0arNx"
                />

                <label className="inp">
                  <input
                    type="email"
                    required
                    className="input-text !text-black font-normal"
                    placeholder=" "
                    name="email"
                    value={data.email}
                    onChange={(e) => setData({ ...data, email: e.target.value })}
                  />
                  <span className="label">البريد الإلكتروني</span>
                  <span className="input-icon ">
                    <i className="fa-solid fa-envelope"></i>
                  </span>
                </label>

                <label className="inp mt-4">
                  <input
                    type={passwordVisible ? "text" : "password"}
                    required
                    className="input-text font-normal text-black"
                    placeholder=" "
                    id="password"
                    name="password"
                    value={data.password}
                    onChange={(e) =>
                      setData({ ...data, password: e.target.value })
                    }
                  />
                  <span className="label">كلمة المرور</span>
                  <span className="input-icon   input-icon-password">
                    <i className="fa-solid fa-lock"></i>
                  </span>
                  <span
                    className="input-icon !left-[20px] !right-auto input-icon-password eye-password"
                    onClick={togglePassword}
                    style={{ cursor: "pointer" }}
                  >
                    <i
                      className={`fa-solid ${
                        passwordVisible ? "fa-eye-slash" : "fa-eye"
                      }`}
                    ></i>
                  </span>
                </label>

                <button
                  className="btn btn-login btn-primary text-white mr-3 hint--right"
                  type="submit"
                >
                  تسجيل الدخول
                </button>
              </form>

              <p className="text-mute">
                <a href="#">هل نسيت كلمة المرور؟</a>
              </p>
            </main>
          </div>
        </div>
      </div>
    </main>
  );
};

export default StudentLogin;
