import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const StatsSection = () => {
  const stats = [
    { value: "48K", label: "Toys Manufactured" },
    { value: "3M", label: "All Over Sales" },
    { value: "9/10", label: "Certified Quality" },
    { value: "4.8", label: "Customer Reviews" },
    { value: "172k", label: "Branches Now" },
  ];
 
  const parseStat = (str = "") => {
    const match = str.match(/([\d.]+)(.*)/); 
    return {
      number: parseFloat(match?.[1] || 0), 
      suffix: (match?.[2] || "").trim(),    
    };
  };

  const { ref, inView } = useInView({
    triggerOnce: true, 
    threshold: 0.4,    
  });

  return (
    <div ref={ref} className="mt-30 mb-10">
      <div className="bg-[#f58220] py-16 text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-center">
          {stats.map((stat, index) => {
            const { number, suffix } = parseStat(stat.value);
            return (
              <div key={index} className="flex flex-col items-center">
                <h2 className="text-5xl md:text-6xl font-extrabold mb-2">

                  {inView && (
                    <CountUp
                      end={number}
                      duration={3.5}
                      decimals={number % 1 !== 0 ? 1 : 0}
                    />
                  )}
                  {suffix}
                </h2>
                <p className="text-sm md:text-base font-medium opacity-90">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
