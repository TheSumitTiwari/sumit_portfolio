"use client";

import CountUp from "react-countup";

// `stats` is resolved on the server (see getStats in lib/portfolio.js)
const Stats = ({ stats }) => {
  return (
    <section className="pt-4 pb-12 xl:pt-0 xl:pb-0">
      <div className="container mx-auto">
        <div className="flex flex-wrap gap-6 max-w-[80vw] mx-auto xl:max-w-none">
          {stats.map((item, index) => {
            return (
              <div
                className="flex-1 flex gap-4 items-center justify-center xl:justify-start"
                key={index}
              >
                <CountUp
                  end={item.value}
                  duration={5}
                  // with a render prop the component only auto-starts when delay is 0
                  delay={0}
                  suffix={item.suffix}
                >
                  {/* render the final value on the server so it shows without JS */}
                  {({ countUpRef }) => (
                    <span
                      ref={countUpRef}
                      className="text-4xl xl:text-6xl font-extrabold"
                    >
                      {item.value}
                      {item.suffix}
                    </span>
                  )}
                </CountUp>
                {/* <p className="text-4xl xl:text-6xl font-light">{item.symbol}</p> */}
                <p
                  className={`${
                    item.label.length < 15 ? "max-w-[100px]" : "max-w-[150px]"
                  } leading-snug text-white/80`}
                >
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
