import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import * as XLSX from "xlsx";

export default function SendWhatsapp() {
  const [status, setStatus] = useState("");
  const [file, setfile] = useState(null);

  const sendEmailToEach = (file) => {
    if (!file) {
      alert("Please Select a file first");
      return;
    }
    const reader = new FileReader();
    reader.onload = (evt) => {
      const arrayBuffer = evt.target.result;
      // Proper XLSX.read usage
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet);

      for (let i = 0; i < json.length; i++) {
        sendEmailToReceiver(json[i]["Receiver_Email"]);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const sendEmailToReceiver = (MAIL) => {
    emailjs
      .send(
        "service_tj3tzek",
        "template_7v9m1tq",
        {
          to_email: MAIL,
        },
        "ADMbD5spT21HBEHDF"
      )
      .then(
        () => {
          setStatus("Email Sent Succefully.");
        },
        (error) => {
          setStatus("Failed to send Email !");
        }
      );
  };
  //
  // service Id service_tj3tzek
  // template id template_7v9m1tq
  // public key ADMbD5spT21HBEHDF

  return (
    <div className="EmailDiv">
      <div className="container px-[2rem] py-[4rem]">
        <h1 className="text-center text-3xl transition-transform translate-x-9">
          Send Email Here !
        </h1>
        <div className="relative h-72 w-full flex justify-center mt-8">
          <div>
            <label className="text-xl font-bold mr-4 my-4">
              Please select the excel file only.
            </label>
            <input
              onChange={(e) => {
                setfile(e.target.files[0]);
              }}
              className="h-16 w-full border-2 border-black p-4 text-lg font-extrabold"
              type="file"
            />
            <button
              onClick={() => sendEmailToEach(file)}
              className="absolute border-2 bg-black rounded-full text-white p-2 mx-4 hover:border-black hover:bg-white hover:text-black hover:scale-105 hover:shadow-md"
              type="button"
            >
              SEND TO ALL
            </button>
          </div>
        </div>
        <pre></pre>
      </div>
    </div>
  );
}
