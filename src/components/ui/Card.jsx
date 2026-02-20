import React from "react";

const Card = ({ isUnderline = false, children }) => {
  return (
    <div
      className={
        isUnderline
          ? "rounded-[45px] border border-dark shadow-[0px_5px_0px_#191a23]"
          : "rounded-[45px]"
      }
    >
      {children}
    </div>
  );
};

export default Card;
