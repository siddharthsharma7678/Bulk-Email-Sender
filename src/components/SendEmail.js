import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export default function SendEmail() {
  const [status, setStatus] = useState("");
  const [receiverEmail, setReceiverEmail] = useState("");

  const clearInput = () => {
    setReceiverEmail("");
  };

  const sendEmailToReceiver = () => {
    emailjs
      .send(
        "service_tj3tzek",
        "template_7v9m1tq",
        {
          to_email: receiverEmail,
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
              Enter Receivers Email
            </label>
            <input
              className="h-12 w-full border-4 border-black p-4 text-lg font-extrabold"
              type="email"
              value={receiverEmail}
              onChange={(e) => {
                setReceiverEmail(e.target.value);
                setStatus("");
              }}
            />
            <button
              onClick={() => {
                sendEmailToReceiver();
                clearInput();
              }}
              className="absolute border-2 bg-black rounded-full text-white p-2 mx-4 hover:border-black hover:bg-white hover:text-black hover:scale-105 hover:shadow-md"
              type="button"
            >
              GO
            </button>
            {status && <p>{status}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
