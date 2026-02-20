import React from "react";
import { capitalize } from "../../utils";

const Tag = ({ tags }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, index) => (
        <span
          key={tag || index}
          className="px-2 py-1 bg-lime text-black rounded-full text-xs hover:opacity-90"
        >
          <a href={`/articles/tag/${tag}`}>
            #{capitalize(tag)}
          </a>
        </span>
      ))}
    </div>
  );
};

export default Tag;
