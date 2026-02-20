import React from "react";
import linkd from "../../assets/pics/profile-in.svg";
import Card from "./Card";

const TeamCard = ({ pic, name, role, description, link }) => {
  return (
    <Card isUnderline={true}>
      <div className="p-[60px]">
        <div className="flex flex-col sm:flex-row relative">
          {/* Profile Image */}
          <div>
            <img src={pic} alt={name} />
          </div>

          {/* Name + Role */}
          <div className="flex flex-col justify-end sm:ml-5">
            <h3 className="text-lg font-medium">{name}</h3>
            <p className="text-sm font-normal">{role}</p>
          </div>

          {/* LinkedIn Icon */}
          <a
            href={link}
            className="absolute right-0 top-0"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={linkd} alt="LinkedIn Logo" />
          </a>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-black my-7"></div>

        {/* Description */}
        <div>{description}</div>
      </div>
    </Card>
  );
};

export default TeamCard;
