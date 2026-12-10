"use client";

import React from "react";
import Image from "next/image";
import { FieldScene } from "../motion/GlobalField";
import { Assemble } from "../motion/primitives";
import { motion } from "framer-motion";

const CLIENTS = [
  { name: "Al Baik", logo: "/albaik.webp", subtitle: "QSR Chain" },
  { name: "Mezbaan", logo: "/mezbaan.webp", subtitle: "Fine Dining" },
  { name: "Origami Café", logo: "/origami.webp", subtitle: "Japanese Dining" },
  { name: "The Meatt Boys", logo: "/meatboys.jpeg", subtitle: "Burgers & Grills" },
  { name: "MúrAbba", logo: "/murabba.jpeg", subtitle: "Luxury Café" },
  { name: "Abb's Corner", logo: "/abbcorner.png", subtitle: "Burgers & Fries" },
  { name: "Gully Bites", logo: "/gullybites.webp", subtitle: "Smash Burgers & Wraps" },
  { name: "Bowl Bite's", logo: "/bowlbites.png", subtitle: "Desserts & Shakes" },
];

export default function TrustedByScene() {
  return (
    <FieldScene
      id="trusted-by"
      domId="scene-trusted-by"
      chaos={0}
      sync={0}
      presence={1}
      className="py-16 sm:py-24 border-b border-slate-200/50"
      style={{
        background: "linear-gradient(180deg, #FAFAFA 0%, #FFFFFF 100%)",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
      ariaLabel="Trusted by Leading Brands"
    >
      {/* Subtle background flare */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-amber-500/5 blur-[120px] rounded-[100%] pointer-events-none"
        aria-hidden="true"
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Assemble
          as="div"
          delay={0.1}
          style={{
            textAlign: "center",
            marginBottom: "48px",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              lineHeight: 1.1,
              fontWeight: 800,
              color: "var(--espresso)",
              letterSpacing: "-0.02em",
            }}
          >
            Restaurants already running{" "}
            <br />
            <em style={{ fontStyle: "italic", color: "var(--amber)", fontWeight: 400 }}>
              on Alayn.
            </em>
          </h2>
        </Assemble>

        <Assemble delay={0.2} as="div" className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch justify-center">
          {CLIENTS.map((client, idx) => (
            <motion.div 
              key={`client-${idx}`} 
              whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
              // A lone card on the last row sits in the middle instead of the first column
              className={`relative w-full max-w-[320px] mx-auto group ${
                idx === CLIENTS.length - 1 && CLIENTS.length % 2 === 1 ? "sm:col-span-2 lg:col-span-1" : ""
              } ${idx === CLIENTS.length - 1 && CLIENTS.length % 3 === 1 ? "lg:col-start-2" : ""}`}
            >
              {/* Double bezel container effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-white to-slate-50 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/60" />
              <div className="absolute inset-[1px] rounded-[15px] border border-white" />
              
              <div className="relative px-4 py-6 sm:px-5 sm:py-8 h-full flex flex-col items-center justify-center text-center">
                <h3 className="text-xs sm:text-sm font-semibold text-slate-700 tracking-tight block mb-2">{client.name} — {client.subtitle}</h3>
                
                <div className="relative w-36 h-28 sm:w-44 sm:h-32 transition-transform duration-500 ease-out group-hover:scale-105">
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    fill
                    sizes="(max-width: 640px) 160px, (max-width: 1024px) 192px, 208px"
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </Assemble>
      </div>
    </FieldScene>
  );
}
