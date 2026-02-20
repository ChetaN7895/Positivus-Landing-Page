import React, { useState } from "react";
import decorForm from "../../assets/pics/contact-pic.png";

const Form = () => {
  const [selectedOption, setSelectedOption] = useState("hi");
  const [message, setMessage] = useState("");

  const handleOptionChange = (option) => {
    setSelectedOption(option);

    if (option === "quote") {
      setMessage("We're interested in your services! Please contact us");
    } else {
      setMessage("");
    }
  };

  return (
    <div className="flex relative justify-start items-center p-[60px] bg-[#F3F3F3] rounded-[45px] overflow-hidden">

      <form className="bg-gray sm:p-6 h-full w-full lg:max-w-lg">

        {/* Checkbox Section */}
        <div className="flex flex-col sm:flex-row gap-[35px] sm:items-center mb-10">

          <div className="flex items-center gap-[14px]">
            <input
              type="checkbox"
              checked={selectedOption === "hi"}
              onChange={() => handleOptionChange("hi")}
              className="form-checkbox"
            />
            <label className="text-black">Say Hi</label>
          </div>

          <div className="flex items-center gap-[14px]">
            <input
              type="checkbox"
              checked={selectedOption === "quote"}
              onChange={() => handleOptionChange("quote")}
              className="form-checkbox"
            />
            <label className="text-black">Get a Quote</label>
          </div>

        </div>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-black mb-2">Name*</label>
          <input
            type="text"
            placeholder="Name"
            className="w-full px-[30px] py-[18px] border border-black rounded-[14px] text-black outline-none"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-black mb-2">Email*</label>
          <input
            type="email"
            placeholder="Email"
            className="w-full px-[30px] py-[18px] border border-black rounded-[14px] text-black outline-none"
          />
        </div>

        {/* Message */}
        <div className="mb-4">
          <label className="block text-black mb-2">Message*</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Message"
            className="w-full px-[30px] py-[18px] border border-black rounded-[14px] text-black outline-none"
          />
        </div>

        <button type="submit" className="btn-primary w-full">
          Send
        </button>
      </form>

      {/* Decorative Image */}
      <div className="absolute right-[-25%] top-[2%] bottom-[2%] hidden lg:block">
        <img src={decorForm} alt="decor" />
      </div>

      {/* Custom Checkbox Styling */}
      <style jsx>{`
        .form-checkbox {
          appearance: none;
          width: 28px;
          height: 28px;
          border: 1px solid #000;
          border-radius: 50%;
          outline: none;
          cursor: pointer;
          position: relative;
        }

        .form-checkbox:before {
          content: "";
          display: block;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          position: absolute;
          top: 0;
          left: 0;
          background: var(--green);
          transform: scale(0);
          transition: transform 0.1s ease-in-out;
        }

        .form-checkbox:checked:before {
          transform: scale(0.6);
        }
      `}</style>

    </div>
  );
};

export default Form;
