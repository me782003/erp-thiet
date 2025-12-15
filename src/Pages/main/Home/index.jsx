import React, { useState } from "react";
import Swal from "sweetalert2";

const StudentDashboard = () => {
  return (
    <div className="container-fluid">
      <div className="container-fluid">
        {/* Main content */}
        <div className="card !border-none">
          <div className="card-header header-bg py-3 px-4 !rounded-t-3xl">
            <h3 className=" !flex text-white items-center card-title header-title m-0 ">
              <svg
                className=" w-[35px] svg-inline--fa fa-user-pen"
                aria-hidden="true"
                focusable="false"
                data-prefix="fas"
                data-icon="user-pen"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 512"
                data-fa-i2svg=""
              >
                <path
                  fill="currentColor"
                  d="M223.1 256c70.7 0 128-57.31 128-128s-57.3-128-128-128C153.3 0 96 57.31 96 128S153.3 256 223.1 256zM274.7 304H173.3C77.61 304 0 381.7 0 477.4C0 496.5 15.52 512 34.66 512h286.4c-1.246-5.531-1.43-11.31-.2832-17.04l14.28-71.41c1.943-9.723 6.676-18.56 13.68-25.56l45.72-45.72C363.3 322.4 321.2 304 274.7 304zM371.4 420.6c-2.514 2.512-4.227 5.715-4.924 9.203l-14.28 71.41c-1.258 6.289 4.293 11.84 10.59 10.59l71.42-14.29c3.482-.6992 6.682-2.406 9.195-4.922l125.3-125.3l-72.01-72.01L371.4 420.6zM629.5 255.7l-21.1-21.11c-14.06-14.06-36.85-14.06-50.91 0l-38.13 38.14l72.01 72.01l38.13-38.13C643.5 292.5 643.5 269.7 629.5 255.7z"
                />
              </svg>
              {/* <i class="fa-solid fa-user-pen"></i> Font Awesome fontawesome.com */}
              بروفايل الطالب
            </h3>
          </div>
          <div className="card-body pb-0 py-3 px-3">
            <div className="row">
              <div className="row p-0 m-0">
                <div
                  className="st-big-data bg-teacher p-2 !border-none "
                  style={{
                    boxShadow: "10px 10px 20px #e9e9e9",
                  }}
                >
                  <div className="big-data">
                    <div className="row">
                      <div className="col-sm-12 col-md-10 justify-content-around">
                        <div className="row ">
                          <div className=" px-4 col-12 col-md-9 col-lg-4 d-flex ">
                            <div className=" py-4  color color2 d-flex justify-content-between w-100 me-2 ms-2">
                              <div>
                                <h6 className="fw-bold !text-[16px] text-end">
                                  الكود
                                </h6>
                                <p className="text-end text-[14px]"> 2021206</p>
                              </div>
                              <div>
                                <svg
                                  class="svg-inline--fa fa-phone w-[30px]"
                                  aria-hidden="true"
                                  focusable="false"
                                  data-prefix="fas"
                                  data-icon="phone"
                                  role="img"
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 512 512"
                                  data-fa-i2svg=""
                                >
                                  <path
                                    fill="currentColor"
                                    d="M511.2 387l-23.25 100.8c-3.266 14.25-15.79 24.22-30.46 24.22C205.2 512 0 306.8 0 54.5c0-14.66 9.969-27.2 24.22-30.45l100.8-23.25C139.7-2.602 154.7 5.018 160.8 18.92l46.52 108.5c5.438 12.78 1.77 27.67-8.98 36.45L144.5 207.1c33.98 69.22 90.26 125.5 159.5 159.5l44.08-53.8c8.688-10.78 23.69-14.51 36.47-8.975l108.5 46.51C506.1 357.2 514.6 372.4 511.2 387z"
                                  ></path>
                                </svg>
                                {/* <i class="fa-solid fa-phone"></i> Font Awesome fontawesome.com */}
                              </div>
                            </div>
                          </div>
                          <div className=" px-4 col-12 col-md-9 col-lg-4 d-flex ">
                            <div className=" py-4  color color2 d-flex justify-content-between w-100 me-2 ms-2">
                              <div>
                                <h6 className="fw-bold !text-[16px] text-end">
                                  القسم
                                </h6>
                                <p className="text-end text-[14px]">
                                  {" "}
                                  هندسة الاتصالات والحاسبات
                                </p>
                              </div>
                              <div>
                                <svg
                                  className=" w-[30px]    svg-inline--fa fa-house-chimney-user"
                                  aria-hidden="true"
                                  focusable="false"
                                  data-prefix="fas"
                                  data-icon="house-chimney-user"
                                  role="img"
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 576 512"
                                  data-fa-i2svg=""
                                >
                                  <path
                                    fill="currentColor"
                                    d="M511.8 287.6L512.5 447.7C512.6 483.2 483.9 512 448.5 512H128.1C92.75 512 64.09 483.3 64.09 448V287.6H32.05C14.02 287.6 0 273.5 0 255.5C0 246.5 3.004 238.5 10.01 231.5L266.4 8.016C273.4 1.002 281.4 0 288.4 0C295.4 0 303.4 2.004 309.5 7.014L416 100.7V64C416 46.33 430.3 32 448 32H480C497.7 32 512 46.33 512 64V185L564.8 231.5C572.8 238.5 576.9 246.5 575.8 255.5C575.8 273.5 560.8 287.6 543.8 287.6L511.8 287.6zM288 288C323.3 288 352 259.3 352 224C352 188.7 323.3 160 288 160C252.7 160 224 188.7 224 224C224 259.3 252.7 288 288 288zM192 416H384C392.8 416 400 408.8 400 400C400 355.8 364.2 320 320 320H256C211.8 320 176 355.8 176 400C176 408.8 183.2 416 192 416z"
                                  />
                                </svg>
                                {/* <i class="fa-solid fa-house-chimney-user"></i> Font Awesome fontawesome.com */}
                              </div>
                            </div>
                          </div>
                          <div className=" px-4 col-12 col-md-9 col-lg-4 d-flex ">
                            <div className=" py-4  color color2 d-flex justify-content-between w-100 me-2 ms-2">
                              <div>
                                <h6 className="fw-bold !text-[16px] text-end">
                                  الايميل
                                </h6>
                                <p className="text-end text-[14px]">
                                  2021206@thiet.edu.eg{" "}
                                </p>
                              </div>
                              <div>
                                <svg
                                  className=" w-[30px]    svg-inline--fa fa-envelope"
                                  aria-hidden="true"
                                  focusable="false"
                                  data-prefix="fas"
                                  data-icon="envelope"
                                  role="img"
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 512 512"
                                  data-fa-i2svg=""
                                >
                                  <path
                                    fill="currentColor"
                                    d="M464 64C490.5 64 512 85.49 512 112C512 127.1 504.9 141.3 492.8 150.4L275.2 313.6C263.8 322.1 248.2 322.1 236.8 313.6L19.2 150.4C7.113 141.3 0 127.1 0 112C0 85.49 21.49 64 48 64H464zM217.6 339.2C240.4 356.3 271.6 356.3 294.4 339.2L512 176V384C512 419.3 483.3 448 448 448H64C28.65 448 0 419.3 0 384V176L217.6 339.2z"
                                  />
                                </svg>
                                {/* <i class="fa-solid fa-envelope"></i> Font Awesome fontawesome.com */}
                              </div>
                            </div>
                          </div>
                          <div className=" px-4 col-12 col-md-9 col-lg-4 d-flex">
                            <div className=" py-4  color color2 d-flex justify-content-between w-100 me-2 ms-2">
                              <div>
                                <h6 className="fw-bold !text-[16px] text-end">
                                  المستوي
                                </h6>
                                <p className="text-end text-[14px]">
                                  المستوي الثالث (300){" "}
                                </p>
                              </div>
                              <div>
                                <svg
                                  className=" w-[30px]    svg-inline--fa fa-qrcode"
                                  aria-hidden="true"
                                  focusable="false"
                                  data-prefix="fas"
                                  data-icon="qrcode"
                                  role="img"
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 448 512"
                                  data-fa-i2svg=""
                                >
                                  <path
                                    fill="currentColor"
                                    d="M144 32C170.5 32 192 53.49 192 80V176C192 202.5 170.5 224 144 224H48C21.49 224 0 202.5 0 176V80C0 53.49 21.49 32 48 32H144zM128 96H64V160H128V96zM144 288C170.5 288 192 309.5 192 336V432C192 458.5 170.5 480 144 480H48C21.49 480 0 458.5 0 432V336C0 309.5 21.49 288 48 288H144zM128 352H64V416H128V352zM256 80C256 53.49 277.5 32 304 32H400C426.5 32 448 53.49 448 80V176C448 202.5 426.5 224 400 224H304C277.5 224 256 202.5 256 176V80zM320 160H384V96H320V160zM352 448H384V480H352V448zM448 480H416V448H448V480zM416 288H448V416H352V384H320V480H256V288H352V320H416V288z"
                                  />
                                </svg>
                                {/* <i class="fa-solid fa-qrcode"></i> Font Awesome fontawesome.com */}
                              </div>
                            </div>
                          </div>
                          <div className=" px-4 col-12 col-md-9 col-lg-4 d-flex ">
                            <div className=" py-4  color color2 d-flex justify-content-between w-100 me-2 ms-2">
                              <div>
                                <h6 className="fw-bold !text-[16px] text-end">
                                  عدد الساعات المحققة
                                </h6>
                                <p className="text-end text-[14px]">104</p>
                              </div>
                              <div>
                                <svg
                                  className=" w-[30px]    svg-inline--fa fa-layer-group"
                                  aria-hidden="true"
                                  focusable="false"
                                  data-prefix="fas"
                                  data-icon="layer-group"
                                  role="img"
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 512 512"
                                  data-fa-i2svg=""
                                >
                                  <path
                                    fill="currentColor"
                                    d="M232.5 5.171C247.4-1.718 264.6-1.718 279.5 5.171L498.1 106.2C506.6 110.1 512 118.6 512 127.1C512 137.3 506.6 145.8 498.1 149.8L279.5 250.8C264.6 257.7 247.4 257.7 232.5 250.8L13.93 149.8C5.438 145.8 0 137.3 0 127.1C0 118.6 5.437 110.1 13.93 106.2L232.5 5.171zM498.1 234.2C506.6 238.1 512 246.6 512 255.1C512 265.3 506.6 273.8 498.1 277.8L279.5 378.8C264.6 385.7 247.4 385.7 232.5 378.8L13.93 277.8C5.438 273.8 0 265.3 0 255.1C0 246.6 5.437 238.1 13.93 234.2L67.13 209.6L219.1 279.8C242.5 290.7 269.5 290.7 292.9 279.8L444.9 209.6L498.1 234.2zM292.9 407.8L444.9 337.6L498.1 362.2C506.6 366.1 512 374.6 512 383.1C512 393.3 506.6 401.8 498.1 405.8L279.5 506.8C264.6 513.7 247.4 513.7 232.5 506.8L13.93 405.8C5.438 401.8 0 393.3 0 383.1C0 374.6 5.437 366.1 13.93 362.2L67.13 337.6L219.1 407.8C242.5 418.7 269.5 418.7 292.9 407.8V407.8z"
                                  />
                                </svg>
                                {/* <i class="fa-solid fa-layer-group"></i> Font Awesome fontawesome.com */}
                              </div>
                            </div>
                          </div>
                          <div className=" px-4 col-12 col-md-9 col-lg-4 d-flex ">
                            <div className=" py-4  color color2 d-flex justify-content-between w-100 me-2 ms-2">
                              <div>
                                <h6 className="fw-bold !text-[16px] text-end">
                                  GPA
                                </h6>
                                <p className="text-end text-[14px]">1.843</p>
                              </div>
                              <div>
                                <svg
                                  className=" w-[30px]    svg-inline--fa fa-percent"
                                  aria-hidden="true"
                                  focusable="false"
                                  data-prefix="fas"
                                  data-icon="percent"
                                  role="img"
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 384 512"
                                  data-fa-i2svg=""
                                >
                                  <path
                                    fill="currentColor"
                                    d="M374.6 73.39c-12.5-12.5-32.75-12.5-45.25 0l-320 320c-12.5 12.5-12.5 32.75 0 45.25C15.63 444.9 23.81 448 32 448s16.38-3.125 22.62-9.375l320-320C387.1 106.1 387.1 85.89 374.6 73.39zM64 192c35.3 0 64-28.72 64-64S99.3 64.01 64 64.01S0 92.73 0 128S28.7 192 64 192zM320 320c-35.3 0-64 28.72-64 64s28.7 64 64 64s64-28.72 64-64S355.3 320 320 320z"
                                  />
                                </svg>
                                {/* <i class="fa-solid fa-percent"></i> Font Awesome fontawesome.com */}
                              </div>
                            </div>
                          </div>
                          <div className=" px-4 col-12 col-md-9 col-lg-4 d-flex ">
                            <div className=" py-4  color color2 d-flex justify-content-between w-100 me-2 ms-2">
                              <div>
                                <h6 className="fw-bold !text-[16px] text-end">
                                  المرشد الاكاديمي
                                </h6>
                                <p className="text-end text-[14px]">
                                  د/ علياء محمد صادق
                                </p>
                              </div>
                              <div>
                                <svg
                                  className=" w-[30px]    svg-inline--fa fa-user"
                                  aria-hidden="true"
                                  focusable="false"
                                  data-prefix="fas"
                                  data-icon="user"
                                  role="img"
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 448 512"
                                  data-fa-i2svg=""
                                >
                                  <path
                                    fill="currentColor"
                                    d="M224 256c70.7 0 128-57.31 128-128s-57.3-128-128-128C153.3 0 96 57.31 96 128S153.3 256 224 256zM274.7 304H173.3C77.61 304 0 381.6 0 477.3c0 19.14 15.52 34.67 34.66 34.67h378.7C432.5 512 448 496.5 448 477.3C448 381.6 370.4 304 274.7 304z"
                                  />
                                </svg>
                                {/* <i class="fa-solid fa-user"></i> Font Awesome fontawesome.com */}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-12 col-md-2 !px-5  d-flex justify-content-end">
                        <img
                          src="https://erp.thiet.edu.eg/public/doctor1.png"
                          className="rounded w-100"
                          title=""
                          style={{ height: 165 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="position-fixed top-0 start-0 p-3 mt-5"
          style={{ zIndex: 11 }}
        >
          <div
            id="liveToast"
            className="toast"
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
          >
            <div className="toast-header">
              <img
                src="https://erp.thiet.edu.eg/public/assets/dist/img/logo.png"
                width={50}
                height={50}
                className="rounded me-2"
                alt="..."
              />
              <strong className="ms-auto"> رساله خاصة </strong>
              <small>2025-08-17 11:33:50</small>
              <button
                type="button"
                className="btn-close"
                id="close"
                data-bs-dismiss="toast"
                aria-label="Close"
              />
            </div>
            <div className="toast-body">
              تم الموافقة علي الطلب من فضلك توجهة للحسابات
              <div className="mt-2 pt-2 border-top  d-flex justify-content-end">
                <a
                  type="button"
                  href="https://erp.thiet.edu.eg/student/messageRead/250/18243"
                  className="btn btn-primary btn-sm"
                >
                  {" "}
                  موافق
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid mt-10">
        {/* Main content */}
        <div className="card !border-none">
          <div className="card-header header-bg py-3 px-4 !rounded-t-3xl">
            <h3 className=" !flex text-white items-center card-title header-title m-0 ">
              <svg
                className=" w-[35px] svg-inline--fa fa-user-pen"
                aria-hidden="true"
                focusable="false"
                data-prefix="fas"
                data-icon="user-pen"
                role="img"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 640 512"
                data-fa-i2svg=""
              >
                <path
                  fill="currentColor"
                  d="M223.1 256c70.7 0 128-57.31 128-128s-57.3-128-128-128C153.3 0 96 57.31 96 128S153.3 256 223.1 256zM274.7 304H173.3C77.61 304 0 381.7 0 477.4C0 496.5 15.52 512 34.66 512h286.4c-1.246-5.531-1.43-11.31-.2832-17.04l14.28-71.41c1.943-9.723 6.676-18.56 13.68-25.56l45.72-45.72C363.3 322.4 321.2 304 274.7 304zM371.4 420.6c-2.514 2.512-4.227 5.715-4.924 9.203l-14.28 71.41c-1.258 6.289 4.293 11.84 10.59 10.59l71.42-14.29c3.482-.6992 6.682-2.406 9.195-4.922l125.3-125.3l-72.01-72.01L371.4 420.6zM629.5 255.7l-21.1-21.11c-14.06-14.06-36.85-14.06-50.91 0l-38.13 38.14l72.01 72.01l38.13-38.13C643.5 292.5 643.5 269.7 629.5 255.7z"
                />
              </svg>
              {/* <i class="fa-solid fa-user-pen"></i> Font Awesome fontawesome.com */}
               بيانات التسجيل
            </h3>
          </div>
          <div>
            <img src="/images/Screenshot 2025-12-02 002319.png" alt="" />
          </div>
         
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
