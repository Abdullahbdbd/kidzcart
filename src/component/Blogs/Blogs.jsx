import React from "react";

const blogs = [
  {
    title: "Wonderful Bond Between Child And Toy",
    description:
      "A unique relationship starts to develop the instant a child's eyes light up when they receive a new...",
    date: "Apr 02 2025",
    tags: ["Decorate", "Play", "Toy"],
    image:
      "https://dt-lilnest.myshopify.com/cdn/shop/articles/blog4.jpg?v=1712388174&width=1000",
  },
  {
    title: "Toy Shop Adventures",
    description:
      "A feeling of nostalgia mixed with excitement for the new discoveries that lie ahead permeates the aisles as...",
    date: "Jan 06 2025",
    tags: ["Play", "Toy"],
    image:
      "https://dt-lilnest.myshopify.com/cdn/shop/articles/blog5.jpg?v=1712388231&width=1000",
  },
  {
    title: "Parenting Through Play",
    description:
      'The book "Parenting Through Play" effectively conveys the notion that play is not only an essential part of...',
    date: "Mar 12 2025",
    tags: ["Parenting", "Play"],
    image:
      "https://dt-lilnest.myshopify.com/cdn/shop/articles/blog9.jpg?v=1712388361&width=1000",
  },
];

const BlogCard = ({ blog }) => (
  <div className="bg-white rounded-3xl shadow-md overflow-hidden w-11/12 max-w-sm mx-auto mb-10 md:mb-0">
    <img
      src={blog.image}
      alt={blog.title}
      className="w-full h-64 object-cover"
    />
    <div className="p-4">
      <div className="flex flex-wrap gap-2 mb-2">
        {blog.tags.map((tag) => (
          <span
            key={tag}
            className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
      <h3 className="font-bold text-lg mb-2">{blog.title}</h3>
      <p className="text-gray-600 mb-4 text-sm">{blog.description}</p>
      <div className="flex justify-between items-center">
        <button className="text-orange-500 font-semibold flex items-center gap-1">
          Read More <span>➔</span>
        </button>
        <span className="text-orange-500 text-sm">{blog.date}</span>
      </div>
    </div>
  </div>
);

const Blogs = () => {
  return (
    <section className="bg-[#fff7f0] py-12 px-10">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mt-16 mb-10 
text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 drop-shadow-md">Recent Blogs & Updates</h2>
      <div className="grid md:grid-cols-3">
        {blogs.map((blog) => (
          <BlogCard key={blog.title} blog={blog} />
        ))}
      </div>
    </section>
  );
};

export default Blogs;
