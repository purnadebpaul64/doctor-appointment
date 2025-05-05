import React from "react";
import { useLoaderData } from "react-router";
import BlogCard from "../../Components/BlogCard/BlogCard";

const Blogs = () => {
  const blogs = useLoaderData();
  return (
    <section className="w-full lg:max-w-screen-2xl px-5 lg:px-14 my-4 lg:my-8 mx-auto">
      <div className="text-center space-y-3 my-16">
        <h1 className="text-3xl font-bold">Blogs</h1>
        <p className="text-[20px] text-gray-500">Read Some Awesome Blogs!!</p>
      </div>
      <div>
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog}></BlogCard>
        ))}
      </div>
    </section>
  );
};

export default Blogs;
