import React from "react";
import motabaki from "../../../assets/images/motabaki.png"
import printer from "../../../assets/images/Screenshot 2025-09-26 044044.png"
import { Tooltip } from "antd";
const RemainingSubjects = () => {
  const handlePrint = () => {
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    
    // Get the image element
    const img = new Image();
    img.src = motabaki;
    
    // Wait for image to load
    img.onload = () => {
      printWindow.document.write(`
        <html>
          <head>
            <title>طباعة النتيجة</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                text-align: center;
                font-family: Arial, sans-serif;
              }
              img {
                max-width: 100%;
                height: auto;
                page-break-inside: avoid;
              }
              @media print {
                body {
                  margin: 0;
                  padding: 0;
                }
                img {
                  width: 100%;
                  height: auto;
                }
              }
            </style>
          </head>
          <body>
            <img src="${motabaki}" alt="نتيجة الفصل الدراسى الاول" />
          </body>
        </html>
      `);
      
      printWindow.document.close();
      
      // Wait for content to load then print
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 250);
    };
  };

  return (
    <div className="container-fluid">
      {/* Main content */}
      <div className="card !border-none shadow-xl !py-5">
        <div className="card-header flex items-center justify-between header-bg py-3 px-4 !rounded-t-3xl">
          <h3 className=" text-white !flex items-center card-title header-title m-0 ">
            <svg
              className="svg-inline--fa w-[35px] fa-server ml-2"
              aria-hidden="true"
              focusable="false"
              data-prefix="fas"
              data-icon="server"
              role="img"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 512 512"
              data-fa-i2svg=""
            >
              <path
                fill="currentColor"
                d="M480 288H32c-17.62 0-32 14.38-32 32v128c0 17.62 14.38 32 32 32h448c17.62 0 32-14.38 32-32v-128C512 302.4 497.6 288 480 288zM352 408c-13.25 0-24-10.75-24-24s10.75-24 24-24s24 10.75 24 24S365.3 408 352 408zM416 408c-13.25 0-24-10.75-24-24s10.75-24 24-24s24 10.75 24 24S429.3 408 416 408zM480 32H32C14.38 32 0 46.38 0 64v128c0 17.62 14.38 32 32 32h448c17.62 0 32-14.38 32-32V64C512 46.38 497.6 32 480 32zM352 152c-13.25 0-24-10.75-24-24S338.8 104 352 104S376 114.8 376 128S365.3 152 352 152zM416 152c-13.25 0-24-10.75-24-24S402.8 104 416 104S440 114.8 440 128S429.3 152 416 152z"
              />
            </svg>
            {/* <i class="fa-solid fa-user-pen"></i> Font Awesome fontawesome.com */}
            المواد المتبقية
          </h3>

          <div>
            <Tooltip title="طباعة" placement="right" color="">

          <img 
            src={printer} 
            draggable={false} 
            className="w-[40px] rounded-full select-none !cursor-pointer" 
            alt="" 
            onClick={handlePrint}
          />
            </Tooltip>
          </div>
        </div>
        <div className="card-body pb-0 flex w-full items-center justify-center !px-10 !py-7">
            <img className="w-[1300px] mx-atuo select-none " draggable={false} src={motabaki} alt="" />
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

export default RemainingSubjects;
