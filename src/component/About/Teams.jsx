import React from "react";

const Teams = () => {
   const team = [
    { name: "Thiago Mathew", role: "Managing Director", img: "https://dt-lilnest.myshopify.com/cdn/shop/files/team-3.jpg?v=1711789305&width=1500" },
    { name: "Sofia Ramirez", role: "Design Engineer", img: "https://dt-lilnest.myshopify.com/cdn/shop/files/team-4.jpg?v=1711789305&width=1500" },
    { name: "Lars Andersen", role: "Licensing Specialist", img: "https://dt-lilnest.myshopify.com/cdn/shop/files/team-2.jpg?v=1711789305&width=1500" },
    { name: "Yara Santo", role: "Vice President Sales", img: "https://dt-lilnest.myshopify.com/cdn/shop/files/team-1_72b30f99-9e12-4108-83ac-2d206dcbf46d.jpg?v=1711790452&width=1500" },
  ];

  return (
    <div>
      <div className="bg-[#fdf6f0] py-16 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
          Meet Our Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow"
            >
              {/* Team Image */}
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-80 object-cover"
              />

              {/* Name & Role */}
              <div className="p-4 text-center">
                <h3 className="text-lg font-bold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-sm text-[#f58220] mt-1">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
};

export default Teams;
