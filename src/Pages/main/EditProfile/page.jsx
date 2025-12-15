import React, { useEffect, useState } from "react";
import { useUser } from "../../../context/UserContext";

const EditProfile = () => {
  const { currentUser , updateUser } = useUser();
  const [userData, setUserData] = useState({});

  useEffect(() => {
    if (currentUser) {
      setUserData(currentUser);
    }
  }, [currentUser]);

  const handleUpdateProfile = (e) => {
    updateUser(userData);
  }

  return (
    <div className="container-fluid">
      {/* Main content */}
      <div className="card !border-none shadow-xl !py-5">
        <div className="card-header header-bg py-3 px-4 !rounded-t-3xl">
          <h3 className=" text-white   !flex items-center card-title header-title m-0 ">
            <svg
              className=" w-[35px] svg-inline--fa fa-user-plus"
              aria-hidden="true"
              focusable="false"
              data-prefix="fas"
              data-icon="user-plus"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 640 512"
              data-fa-i2svg=""
            >
              <path
                fill="currentColor"
                d="M224 256c70.7 0 128-57.31 128-128S294.7 0 224 0C153.3 0 96 57.31 96 128S153.3 256 224 256zM274.7 304H173.3C77.61 304 0 381.6 0 477.3C0 496.5 15.52 512 34.66 512h378.7C432.5 512 448 496.5 448 477.3C448 381.6 370.4 304 274.7 304zM616 200h-48v-48C568 138.8 557.3 128 544 128s-24 10.75-24 24v48h-48C458.8 200 448 210.8 448 224s10.75 24 24 24h48v48C520 309.3 530.8 320 544 320s24-10.75 24-24v-48h48C629.3 248 640 237.3 640 224S629.3 200 616 200z"
              />
            </svg>
            {/* <i class="fa-solid fa-user-pen"></i> Font Awesome fontawesome.com */}
            البيانات الشخصية
          </h3>
        </div>
        <div className="card-body pb-0  px-3">
          <div className="row clearfix m-0 mt-3 border-b border-gray-300 ">
            <div className="col-xl-3 col-lg-4 col-sm-6  mt-3 ">
              <div className="  form-floating  input-group !py-3 !rounded-l-lg">
                <span className="input-group-text !rounded-r-lg !px-4" id="">
                  <svg
                    className="svg-inline--fa w-[15px] fa-signature"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="signature"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 512"
                    data-fa-i2svg=""
                  >
                    <path
                      fill="currentColor"
                      d="M192 160C192 177.7 177.7 192 160 192C142.3 192 128 177.7 128 160V128C128 74.98 170.1 32 224 32C277 32 320 74.98 320 128V135.8C320 156.6 318.8 177.4 316.4 198.1L438.8 161.3C450.2 157.9 462.6 161.1 470.1 169.7C479.3 178.3 482.1 190.8 478.4 202.1L460.4 255.1H544C561.7 255.1 576 270.3 576 287.1C576 305.7 561.7 319.1 544 319.1H416C405.7 319.1 396.1 315.1 390 306.7C384 298.4 382.4 287.6 385.6 277.9L398.1 240.4L303.7 268.7C291.9 321.5 272.2 372.2 245.3 419.2L231.4 443.5C218.5 466.1 194.5 480 168.5 480C128.5 480 95.1 447.5 95.1 407.5V335.6C95.1 293.2 123.8 255.8 164.4 243.7L248.8 218.3C253.6 191.1 255.1 163.5 255.1 135.8V128C255.1 110.3 241.7 96 223.1 96C206.3 96 191.1 110.3 191.1 128L192 160zM160 335.6V407.5C160 412.2 163.8 416 168.5 416C171.5 416 174.4 414.4 175.9 411.7L189.8 387.4C207.3 356.6 221.4 324.1 231.8 290.3L182.8 304.1C169.3 309 160 321.5 160 335.6V335.6zM24 368H64V407.5C64 410.4 64.11 413.2 64.34 416H24C10.75 416 0 405.3 0 392C0 378.7 10.75 368 24 368zM616 416H283.5C291.7 400.3 299.2 384.3 305.9 368H616C629.3 368 640 378.7 640 392C640 405.3 629.3 416 616 416z"
                    />
                  </svg>
                  {/* <i class="fa-solid fa-signature"></i> Font Awesome fontawesome.com */}
                </span>
                <input
                  disabled={true}
                  type="text"
                  className="  !py-8 form-control !rounded-md !bg-gray-200 !text-[15px] "
                  placeholder=" "
                  name="name"
                  defaultValue="كريم أحمد السيد عبدالقادر درويش"
                  readOnly
                  id=""
                />
                <label
                  htmlFor=""
                  className="!absolute right-16  !bg-transparent leading-none !h-fit  !text-2xl w-fit !font-normal"
                >
                  الاسم باللغة العربية{" "}
                </label>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-sm-6  mt-3 ">
              <div className="  form-floating  input-group !py-3 ">
                <span className="input-group-text !rounded-r-lg !px-4" id="">
                  <svg
                    className="svg-inline--fa w-[15px] fa-signature"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="signature"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 640 512"
                    data-fa-i2svg=""
                  >
                    <path
                      fill="currentColor"
                      d="M192 160C192 177.7 177.7 192 160 192C142.3 192 128 177.7 128 160V128C128 74.98 170.1 32 224 32C277 32 320 74.98 320 128V135.8C320 156.6 318.8 177.4 316.4 198.1L438.8 161.3C450.2 157.9 462.6 161.1 470.1 169.7C479.3 178.3 482.1 190.8 478.4 202.1L460.4 255.1H544C561.7 255.1 576 270.3 576 287.1C576 305.7 561.7 319.1 544 319.1H416C405.7 319.1 396.1 315.1 390 306.7C384 298.4 382.4 287.6 385.6 277.9L398.1 240.4L303.7 268.7C291.9 321.5 272.2 372.2 245.3 419.2L231.4 443.5C218.5 466.1 194.5 480 168.5 480C128.5 480 95.1 447.5 95.1 407.5V335.6C95.1 293.2 123.8 255.8 164.4 243.7L248.8 218.3C253.6 191.1 255.1 163.5 255.1 135.8V128C255.1 110.3 241.7 96 223.1 96C206.3 96 191.1 110.3 191.1 128L192 160zM160 335.6V407.5C160 412.2 163.8 416 168.5 416C171.5 416 174.4 414.4 175.9 411.7L189.8 387.4C207.3 356.6 221.4 324.1 231.8 290.3L182.8 304.1C169.3 309 160 321.5 160 335.6V335.6zM24 368H64V407.5C64 410.4 64.11 413.2 64.34 416H24C10.75 416 0 405.3 0 392C0 378.7 10.75 368 24 368zM616 416H283.5C291.7 400.3 299.2 384.3 305.9 368H616C629.3 368 640 378.7 640 392C640 405.3 629.3 416 616 416z"
                    />
                  </svg>
                  {/* <i class="fa-solid fa-signature"></i> Font Awesome fontawesome.com */}
                </span>
                <input
                  disabled={true}
                  type="text"
                  className="  !py-8 form-control !rounded-md !bg-gray-200 !text-[15px] "
                  placeholder=" "
                  name="nameEn"
                  id=""
                  defaultValue="Karim Ahmed ELsayed Darwish"
                  readOnly
                />
                <label
                  htmlFor=""
                  className="!absolute right-16  !bg-transparent leading-none !h-fit  !text-2xl w-fit !font-normal"
                >
                  {" "}
                  الاسم باللغة الانجليزية
                </label>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-sm-6  mt-3 ">
              <div className="  form-floating  input-group !py-3 !rounded-l-lg">
                <span className="input-group-text !rounded-r-lg !px-4" id="">
                  <svg
                    className="svg-inline--fa w-[15px] fa-mobile-screen"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="mobile-screen"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 384 512"
                    data-fa-i2svg=""
                  >
                    <path
                      fill="currentColor"
                      d="M320 0H64C37.5 0 16 21.5 16 48v416C16 490.5 37.5 512 64 512h256c26.5 0 48-21.5 48-48v-416C368 21.5 346.5 0 320 0zM240 447.1C240 456.8 232.8 464 224 464H159.1C151.2 464 144 456.8 144 448S151.2 432 160 432h64C232.8 432 240 439.2 240 447.1zM304 384h-224V64h224V384z"
                    />
                  </svg>
                  {/* <i class="fa-solid fa-mobile-screen"></i> Font Awesome fontawesome.com */}
                </span>
                <input
                  disabled={true}
                  type="number"
                  className="  !py-8 form-control !rounded-md !bg-gray-200 !text-[15px] "
                  placeholder=" "
                  name="phone2"
                  defaultValue={"01002989840"}
                  readOnly
                  id=""
                />
                <label
                  htmlFor=""
                  className="!absolute right-16  !bg-transparent leading-none !h-fit  !text-2xl w-fit !font-normal"
                >
                  {" "}
                  المحمول{" "}
                </label>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-sm-6  mt-3 ">
              <div className="  form-floating  input-group !py-3 !rounded-l-lg">
                <span className="input-group-text !rounded-r-lg !px-4" id="">
                  <svg
                    className="svg-inline--fa w-[15px] fa-wand-magic-sparkles"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="wand-magic-sparkles"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 576 512"
                    data-fa-i2svg=""
                  >
                    <path
                      fill="currentColor"
                      d="M248.8 4.994C249.9 1.99 252.8 .0001 256 .0001C259.2 .0001 262.1 1.99 263.2 4.994L277.3 42.67L315 56.79C318 57.92 320 60.79 320 64C320 67.21 318 70.08 315 71.21L277.3 85.33L263.2 123C262.1 126 259.2 128 256 128C252.8 128 249.9 126 248.8 123L234.7 85.33L196.1 71.21C193.1 70.08 192 67.21 192 64C192 60.79 193.1 57.92 196.1 56.79L234.7 42.67L248.8 4.994zM427.4 14.06C446.2-4.686 476.6-4.686 495.3 14.06L529.9 48.64C548.6 67.38 548.6 97.78 529.9 116.5L148.5 497.9C129.8 516.6 99.38 516.6 80.64 497.9L46.06 463.3C27.31 444.6 27.31 414.2 46.06 395.4L427.4 14.06zM461.4 59.31L356.3 164.3L379.6 187.6L484.6 82.58L461.4 59.31zM7.491 117.2L64 96L85.19 39.49C86.88 34.98 91.19 32 96 32C100.8 32 105.1 34.98 106.8 39.49L128 96L184.5 117.2C189 118.9 192 123.2 192 128C192 132.8 189 137.1 184.5 138.8L128 160L106.8 216.5C105.1 221 100.8 224 96 224C91.19 224 86.88 221 85.19 216.5L64 160L7.491 138.8C2.985 137.1 0 132.8 0 128C0 123.2 2.985 118.9 7.491 117.2zM359.5 373.2L416 352L437.2 295.5C438.9 290.1 443.2 288 448 288C452.8 288 457.1 290.1 458.8 295.5L480 352L536.5 373.2C541 374.9 544 379.2 544 384C544 388.8 541 393.1 536.5 394.8L480 416L458.8 472.5C457.1 477 452.8 480 448 480C443.2 480 438.9 477 437.2 472.5L416 416L359.5 394.8C354.1 393.1 352 388.8 352 384C352 379.2 354.1 374.9 359.5 373.2z"
                    />
                  </svg>
                  {/* <i class="fa-solid fa-wand-magic-sparkles"></i> Font Awesome fontawesome.com */}
                </span>

                <input
                  disabled={true}
                  type="text"
                  className="  !py-8 form-control !rounded-md !bg-gray-200 !text-[15px] "
                  placeholder=" "
                  defaultValue={"تنسيق"}
                  readOnly
                  id=""
                />
                <label
                  htmlFor=""
                  className="!absolute right-16  !bg-transparent leading-none !h-fit  !text-2xl w-fit !font-normal"
                >
                  {" "}
                  طريقة الالتحاق{" "}
                </label>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-sm-6  mt-3 ">
              <div className="  form-floating  input-group !py-3 !rounded-l-lg">
                <div className="  form-floating  input-group !py-3 !rounded-l-lg">
                  <span className="input-group-text !rounded-r-lg !px-4" id="">
                    <svg
                      className="svg-inline--fa w-[15px] fa-address-card"
                      aria-hidden="true"
                      focusable="false"
                      data-prefix="fas"
                      data-icon="address-card"
                      role="img"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 576 512"
                      data-fa-i2svg=""
                    >
                      <path
                        fill="currentColor"
                        d="M512 32H64C28.65 32 0 60.65 0 96v320c0 35.35 28.65 64 64 64h448c35.35 0 64-28.65 64-64V96C576 60.65 547.3 32 512 32zM176 128c35.35 0 64 28.65 64 64s-28.65 64-64 64s-64-28.65-64-64S140.7 128 176 128zM272 384h-192C71.16 384 64 376.8 64 368C64 323.8 99.82 288 144 288h64c44.18 0 80 35.82 80 80C288 376.8 280.8 384 272 384zM496 320h-128C359.2 320 352 312.8 352 304S359.2 288 368 288h128C504.8 288 512 295.2 512 304S504.8 320 496 320zM496 256h-128C359.2 256 352 248.8 352 240S359.2 224 368 224h128C504.8 224 512 231.2 512 240S504.8 256 496 256zM496 192h-128C359.2 192 352 184.8 352 176S359.2 160 368 160h128C504.8 160 512 167.2 512 176S504.8 192 496 192z"
                      />
                    </svg>
                    {/* <i class="fa-solid fa-address-card"></i> Font Awesome fontawesome.com */}
                  </span>
                  <input
                    disabled={true}
                    type="number"
                    className="  !py-8 form-control !rounded-md !bg-gray-200 !text-[15px] "
                    placeholder=" "
                    name="nid"
                    defaultValue={30311071601811}
                    id=""
                    minLength={14}
                    maxLength={14}
                    readOnly
                  />
                  <label
                    htmlFor=""
                    className="!absolute right-16  !bg-transparent leading-none !h-fit  !text-2xl w-fit !font-normal"
                  >
                    {" "}
                    الرقم القومى{" "}
                  </label>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-sm-6  mt-3 ">
              <div className="  form-floating  input-group !py-3 !rounded-l-lg">
                <span className="input-group-text !rounded-r-lg !px-4" id="">
                  <svg
                    className="svg-inline--fa w-[15px] fa-layer-group"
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
                </span>
                <input
                  disabled={true}
                  className="  !py-8 form-control !rounded-md !bg-gray-200 !text-[15px] "
                  name="level_id"
                  defaultValue="المستوي الثالث (300)"
                  readOnly
                />
                <label
                  htmlFor=""
                  className="!absolute right-16  !bg-transparent leading-none !h-fit  !text-2xl w-fit !font-normal"
                >
                  المستوي{" "}
                </label>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-sm-6  mt-3 ">
              <div className="  form-floating  input-group !py-3 !rounded-l-lg">
                <span className="input-group-text !rounded-r-lg !px-4" id="">
                  <svg
                    className="svg-inline--fa w-[15px] fa-envelope"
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
                </span>
                <input
                  type="text"
                  className="  !py-8 form-control !rounded-md  !text-[15px] "
                  placeholder=" "
                  name="email"
                  defaultValue="2021206@thiet.edu.eg"
                  id=""
                  required=""
                  value={userData.email}
                  onChange={(e)=>{
                    setUserData({
                      ...userData,
                      email: e.target.value
                    })
                  }}
                />
                <label
                  htmlFor=""
                  className="!absolute !z-20  right-16  !bg-transparent leading-none !h-fit  !text-2xl w-fit !font-normal"
                >
                  {" "}
                  الايميل
                </label>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-sm-6  mt-3 ">
              <div className="  form-floating  input-group !py-3 !rounded-l-lg">
                <span className="input-group-text !rounded-r-lg !px-4" id="">
                  <svg
                    className="svg-inline--fa w-[15px] fa-lock"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="lock"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 448 512"
                    data-fa-i2svg=""
                  >
                    <path
                      fill="currentColor"
                      d="M80 192V144C80 64.47 144.5 0 224 0C303.5 0 368 64.47 368 144V192H384C419.3 192 448 220.7 448 256V448C448 483.3 419.3 512 384 512H64C28.65 512 0 483.3 0 448V256C0 220.7 28.65 192 64 192H80zM144 192H304V144C304 99.82 268.2 64 224 64C179.8 64 144 99.82 144 144V192z"
                    />
                  </svg>
                  {/* <i class="fa-solid fa-lock"></i> Font Awesome fontawesome.com */}
                </span>
                <input
                  type="number"
                  onWheel={(e) => e.target.blur()}
                  className="  !py-8 form-control !rounded-md   !text-[15px] "
                  placeholder=" "
                  name="password"
                  defaultValue={userData.password}
                  id=""
                  required=""
                  value={userData.password}
                  onChange={(e)=>{
                    setUserData({
                      ...userData,
                      password: e.target.value
                    })
                  }}
                />
                <label
                  htmlFor=""
                  className="!absolute right-16 !z-20 !bg-transparent leading-none !h-fit  !text-2xl w-fit !font-normal"
                >
                  الباسورد
                </label>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-sm-6  mt-3 ">
              <div className="  form-floating  input-group !py-3 !rounded-l-lg">
                <span className="input-group-text !rounded-r-lg !px-4" id="">
                  <svg
                    className="svg-inline--fa w-[15px] fa-briefcase"
                    aria-hidden="true"
                    focusable="false"
                    data-prefix="fas"
                    data-icon="briefcase"
                    role="img"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    data-fa-i2svg=""
                  >
                    <path
                      fill="currentColor"
                      d="M320 336c0 8.844-7.156 16-16 16h-96C199.2 352 192 344.8 192 336V288H0v144C0 457.6 22.41 480 48 480h416c25.59 0 48-22.41 48-48V288h-192V336zM464 96H384V48C384 22.41 361.6 0 336 0h-160C150.4 0 128 22.41 128 48V96H48C22.41 96 0 118.4 0 144V256h512V144C512 118.4 489.6 96 464 96zM336 96h-160V48h160V96z"
                    />
                  </svg>
                  {/* <i class="fa-solid fa-briefcase"></i> Font Awesome fontawesome.com */}
                </span>
                <input
                  disabled={true}
                  type="text"
                  className="  !py-8 form-control !rounded-md !bg-gray-200 !text-[15px] "
                  placeholder=" "
                  name="password"
                  defaultValue={"هندسة الاتصالات والحاسبات"}
                  id=""
                  required=""
                />
                <label
                  htmlFor=""
                  className="!absolute right-16  !bg-transparent leading-none !h-fit  !text-2xl w-fit !font-normal"
                >
                  القسم{" "}
                </label>
              </div>
            </div>
            {/* <div className="col-xl-3 col-lg-4 col-sm-6  mt-3  ">
              <div className="  form-floating  input-group !py-3 !rounded-l-lg">
                <div className="photo  col-sm-4">
                  <img
                    id="imgshow"
                    className="stu-img"
                    src="https://erp.thiet.edu.eg/public//storage"
                  />
                </div>
              </div>
            </div> */}
          </div>
        </div>
        <div className="card-footer">
          <button 
            onClick={handleUpdateProfile}
            type="submit"
            onclick="submitForm(this);"
            className="btn btn-primary mr-2 !p-5 !px-6 hint--right submit w-fit"
            form="form1"
          >
            <svg
              className="svg-inline--fa w-[15px] fa-check"
              aria-hidden="true"
              focusable="false"
              data-prefix="fas"
              data-icon="check"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 448 512"
              data-fa-i2svg=""
            >
              <path
                fill="currentColor"
                d="M438.6 105.4C451.1 117.9 451.1 138.1 438.6 150.6L182.6 406.6C170.1 419.1 149.9 419.1 137.4 406.6L9.372 278.6C-3.124 266.1-3.124 245.9 9.372 233.4C21.87 220.9 42.13 220.9 54.63 233.4L159.1 338.7L393.4 105.4C405.9 92.88 426.1 92.88 438.6 105.4H438.6z"
              />
            </svg>
            {/* <i class="fa fa-check" aria-hidden="true"></i> Font Awesome fontawesome.com */}
            <div className="loading d-none">
              <div />
              <div />
              <div />
            </div>
          </button>
          <button
            type="reset"
            className="btn !p-5 !px-6 bg-secondary float-start ml-3"
          >
            <svg
              className="svg-inline--fa w-[15px] fa-arrows-rotate"
              aria-hidden="true"
              focusable="false"
              data-prefix="fas"
              data-icon="arrows-rotate"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
              data-fa-i2svg=""
            >
              <path
                fill="currentColor"
                d="M464 16c-17.67 0-32 14.31-32 32v74.09C392.1 66.52 327.4 32 256 32C161.5 32 78.59 92.34 49.58 182.2c-5.438 16.81 3.797 34.88 20.61 40.28c16.89 5.5 34.88-3.812 40.3-20.59C130.9 138.5 189.4 96 256 96c50.5 0 96.26 24.55 124.4 64H336c-17.67 0-32 14.31-32 32s14.33 32 32 32h128c17.67 0 32-14.31 32-32V48C496 30.31 481.7 16 464 16zM441.8 289.6c-16.92-5.438-34.88 3.812-40.3 20.59C381.1 373.5 322.6 416 256 416c-50.5 0-96.25-24.55-124.4-64H176c17.67 0 32-14.31 32-32s-14.33-32-32-32h-128c-17.67 0-32 14.31-32 32v144c0 17.69 14.33 32 32 32s32-14.31 32-32v-74.09C119.9 445.5 184.6 480 255.1 480c94.45 0 177.4-60.34 206.4-150.2C467.9 313 458.6 294.1 441.8 289.6z"
              />
            </svg>
            {/* <i class="fa-solid fa-arrows-rotate"></i> Font Awesome fontawesome.com */}
          </button>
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
  );
};

export default EditProfile;
