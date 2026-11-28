"use client";

import { BsArrowDownRight } from "react-icons/bs";
import Link from "next/link";
import { motion } from "framer-motion";

import portfolio from "@/config/portfolio";
import { itemNumber } from "@/lib/portfolio";

const Certificates = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-12 ">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { delay: 0.6, duration: 0.4, ease: "easeIn" },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-[60px]"
        >
          {portfolio.certificates.map((item, index) => {
            return (
              <div
                key={index}
                className="flex-1 flex flex-col justify-center gap-3 group border-b-2 border-white/20 w-full"
              >
                {/* top */}
                <div className="w-full flex justify-between items-center">
                  <div className="text-5xl font-extrabold text-outline text-transparent group-hover:text-outline-hover transition-all duration-500">
                    {itemNumber(index)}
                  </div>
                  <Link
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View certificate: ${item.title}`}
                    className="w-[50px] h-[50px] rounded-full bg-white group-hover:bg-accent transition-all duration-500 flex justify-center items-center hover:-rotate-45 "
                  >
                    <BsArrowDownRight className="text-primary text-3xl" />
                  </Link>
                </div>
                {/* title */}
                <h2 className="text-[22px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500">
                  {item.title}
                </h2>
                <span className="text-accent text-[16px]">
                  {item.organization}
                </span>
                <span className="text-white/80 text-[14px]">{item.issued}</span>
                {/* <div className="border-b border-white/20 w-full"></div> */}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
