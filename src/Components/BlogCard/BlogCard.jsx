import React from "react";
import { MdOutlineDateRange } from "react-icons/md";

const BlogCard = ({ blog }) => {
  const { title, description, publish_date } = blog;
  return (
    <div className="p-8 rounded-3xl bg-white mb-5 space-y-5">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <div className="border-y-2 border-dashed border-gray-400 py-4">
        <p className="text-blue-800 text-[20px]">
          <strong>Answer:</strong>
        </p>
        <p className="text-[18px]">{description}</p>
      </div>
      <div className="text-gray-500 flex gap-3 items-center">
        <MdOutlineDateRange size={25} />
        <p className="text-[18px]">Added at {publish_date}</p>
      </div>
    </div>
  );
};

export default BlogCard;
