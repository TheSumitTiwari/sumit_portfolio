"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

import portfolio from "@/config/portfolio";

const info = [
  {
    icon: <FaEnvelope />,
    title: "Email",
    description: portfolio.profile.email,
    href: `mailto:${portfolio.profile.email}`,
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Address",
    description: portfolio.profile.location,
  },
];

import { motion } from "framer-motion";

const Contact = () => {
  const [sent, setSent] = useState(false);

  // No backend: compose the message in the visitor's mail client.
  const handleSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = `${f.get("firstname")} ${f.get("lastname")}`.trim();
    const body = `${f.get("message")}\n\n— ${name}\nEmail: ${f.get("email")}${
      f.get("phone") ? `\nPhone: ${f.get("phone")}` : ""
    }`;
    window.location.href = `mailto:${portfolio.profile.email}?subject=${encodeURIComponent(
      `Portfolio contact from ${name}`
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.6, duration: 0.4, ease: "easeIn" },
      }}
      className="py-6"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-[30px]">
          <div className="xl:w-[54%] order-2 xl:order-none">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-10 bg-[#27272c] rounded-xl">
              <h3 className="text-4xl text-accent">Let's work together</h3>
              {/* <p>
                Duis tempor commodo id minim eiusmod labore anim est excepteur
                minim culpa voluptate.
              </p> */}
              {/* input */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input name="firstname" type="text" autoComplete="given-name" required placeholder="First name" />
                <Input name="lastname" type="text" autoComplete="family-name" required placeholder="Last name" />
                <Input name="email" type="email" autoComplete="email" required placeholder="Email address" />
                <Input name="phone" type="tel" autoComplete="tel" placeholder="Phone number" />
              </div>
              {/* message */}
              <Textarea
                name="message"
                required
                className="h-[200px]"
                placeholder="Type your message here."
              />
              <Button size="md" className="max-w-40">
                send message
              </Button>
              {sent && (
                <p role="status" className="text-accent">
                  Opening your email app to send the message. If nothing
                  opens, write to {portfolio.profile.email}.
                </p>
              )}
            </form>
          </div>
          <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
            <ul className="flex flex-col gap-6">
              {info.map((item, index) => {
                return (
                  <li key={index} className="flex items-center gap-6">
                    <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-[#27272c] text-accent rounded-md flex items-center justify-center">
                      <div className="text-[28px]">{item.icon}</div>
                    </div>
                    <div className="flex-1">
                      <p className="text-white/60">{item.title}</p>
                      <h3 className="text-xl">
                        {item.href ? (
                          <a href={item.href} className="hover:text-accent">
                            {item.description}
                          </a>
                        ) : (
                          item.description
                        )}
                      </h3>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
