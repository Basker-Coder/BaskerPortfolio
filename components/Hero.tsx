import React from "react";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { ProfileData } from "../types";
import TypingText from "./TypingText"; // adjust path
import LoopTypingText from "./LoopTypingText";

interface HeroProps {
  data: ProfileData;
}

export const Hero: React.FC<HeroProps> = ({ data }) => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-10 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-secondary/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl w-full px-6 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            Available for new opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Hi, I'm{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
              {data.name}
            </span>
          </h1>
          <h3 className="text-2xl font-semibold mb-6 text-white">
  <LoopTypingText
    texts={[
      "MERN Stack Developer",
      "Frontend Engineer",
      "UI/UX Enthusiast",
      "Full-Stack Developer"
    ]}
    speed={70}
    eraseSpeed={40}
    delay={1200}
  />
</h3>
          <p className="text-slate-400 text-lg max-w-xl mx-auto md:mx-0 leading-relaxed">
            {data.tagline}
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4 text-slate-400">
            <MapPin size={18} />
            <span>{data.location}</span>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-4 pt-4">
            {data.socials.linkedin && (
              <a
                href={data.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-white transition-colors"
              >
                <Linkedin size={24} />
              </a>
            )}
            {data.socials.github && (
              <a
                href={data.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-white transition-colors"
              >
                <Github size={24} />
              </a>
            )}
            {data.socials.email && (
              <a
                href={`mailto:${data.socials.email}`}
                className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 hover:text-white transition-colors"
              >
                <Mail size={24} />
              </a>
            )}
          </div>
        </div>

        <div className="relative">
          {/* Placeholder for Profile Image or Abstract Art */}
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-slate-700 relative shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <img
              src="components\src\BASKER_IMG.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
