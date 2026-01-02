import React, { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleForm = (e) => {
    e.preventDefault();
    console.log({
      name,
      email,
      message,
    });
    setEmail("");
    setName("");
    setMessage("");
  };

  return (
    <div className="bg-black flex p-0 justify-center">
      <div className="contact-form w-1/2 p-12 pl-42">
        <h1 className="con text-green-700 text-6xl font-light">Contact Me</h1>
        <form onSubmit={handleForm} className="form-container flex-col gap-7">
          <div className="inputs">
            <label htmlFor="name">
              <input
                type="text"
                placeholder="Name"
                id="name"
                className="contact-label border-0 bg-green-300 rounded-3xl mt-6 h-12 w-62 p-2.5  "
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          </div>
          <div className="inputs">
            <label htmlFor="email">
              <input
                type="text"
                placeholder="Email"
                id="email"
                className="contact-label border-0 bg-green-300 rounded-3xl mt-6 h-12 w-62 p-2.5  "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>
          <div className="inputs">
            <textarea
              type="text"
              placeholder="Message"
              className="border-0 bg-green-300 mt-6 h-32 w-62 p-2.5  resize-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div className="flex justify-start">
            <button className="message-button bg-green-500 rounded-4xl h-12 w-36 mr-3 mt-6">
              Send Message
            </button>
          </div>
        </form>
      </div>
      {/* <div className="h-screen bg-[url('https://static.vecteezy.com/system/resources/thumbnails/001/263/872/small_2x/contact-us-customer-support-concept.jpg')]  w-6/12 bg-contain bg-transparent" ></div> */}
    </div>
  );
}

export default Contact;
