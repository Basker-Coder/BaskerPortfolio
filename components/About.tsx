// // import React from 'react';
// // import { ProfileData } from '../types';

// // import { Calendar, Phone, MapPin, GraduationCap, Mail } from "lucide-react";

// // interface AboutProps {
// //   data: ProfileData;
// // }

// // const getSkillSlug = (skill: string) => {
// //   const s = skill.toLowerCase();
// //   const map: Record<string, string> = {
// //     "c++": "cplusplus",
// //     "c#": "csharp",
// //     ".net": "dotnet",
// //     "next.js": "nextdotjs",
// //     "node.js": "nodedotjs",
// //     "react native": "react",
// //     "vue.js": "vuedotjs",
// //     "aws": "amazonaws",
// //     "html": "html5",
// //     "gemini api": "google",
// //     "tailwind css": "tailwindcss",
// //     "docker": "docker",
// //     "figma": "figma",
// //     "graphql": "graphql",
// //     "mongodb": "mongodb",
// //     "mysql": "mysql",
// //     "github desktop": "github",
// //     "wamp": "apache",
// //     "postman": "postman",
// //     "express.js": "express",
// //     "bootstrap": "bootstrap",
// //     "javascript": "javascript"
// //   };
  
// //   if (map[s]) return map[s];
// //   return s.replace(/[^a-z0-9]/g, '');
// // };

// // const SkillItem = ({ skill }: { skill: string }) => {
// //   const [error, setError] = React.useState(false);
// //   const slug = getSkillSlug(skill);
  
// //   if (error) {
// //     return (
// //        <div className="px-4 py-2 bg-slate-800/80 backdrop-blur-sm rounded-lg border border-slate-700 text-slate-300 font-mono text-sm whitespace-nowrap shadow-lg">
// //          {skill}
// //        </div>
// //     );
// //   }

// //   return (
// //     <div className="group flex flex-col items-center gap-3 mx-6 select-none">
// //       <div className="w-20 h-20 flex items-center justify-center bg-slate-800/40 backdrop-blur-md rounded-2xl border border-slate-700/50 group-hover:border-primary/50 group-hover:bg-slate-800/60 transition-all duration-300 shadow-lg shadow-black/20">
// //          <img 
// //             src={`https://cdn.simpleicons.org/${slug}`}
// //             alt={skill}
// //             className="w-10 h-10 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
// //             onError={() => setError(true)}
// //          />
// //       </div>
// //       <span className="text-xs font-medium text-slate-400 group-hover:text-primary transition-colors">
// //         {skill}
// //       </span>
// //     </div>
// //   );
// // };

// // export const About: React.FC<AboutProps> = ({ data }) => {

// //   const skills = data.skills.length < 10 
// //     ? [...data.skills, ...data.skills, ...data.skills] 
// //     : data.skills;

// //   return (
// //     <section className="py-20 px-6 max-w-6xl mx-auto">
// //       {/* Title */}
      // <h2 className="text-4xl font-extrabold mb-10 flex items-center gap-2">
      //   <span className="text-blue-400">01.</span> About Me
      // </h2>

// //       {/* ABOUT BOX */}
//       // <div className="relative bg-[#0a0f1f]/60 backdrop-blur-xl border border-slate-700/50 p-10 rounded-2xl shadow-xl">
        
//       //   {/* Top blue line */}
//       //   <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-400 to-blue-200 rounded-t-2xl"></div>

//       //   {/* Content */}
//       //   <div className="grid md:grid-cols-2 gap-12 mt-4">

//       //     {/* LEFT SIDE */}
//       //     <div className="space-y-6 text-slate-300 leading-relaxed">
//       //       <p>
//       //         My name is <strong className="text-white">Basker K</strong>, and I am a passionate 
//       //         <strong className="text-white"> Full-Stack Developer</strong> with hands-on experience in building 
//       //         modern web applications using React, Node.js, Express, MongoDB, and MySQL.
//       //       </p>

//       //       <p>
//       //         I enjoy exploring new technologies and love building real-world applications that 
//       //         solve meaningful problems. I have strong skills in C, C++, JavaScript, and Python, 
//       //         and I have worked on IoT systems, automation tools, biometric systems, and dashboard applications.
//       //       </p>

//       //       <p>
//       //         I also love UI/UX and spend time designing interfaces using Canva, Figma, and Photoshop. 
//       //         Always excited to learn, grow, and build innovative digital experiences.
//       //       </p>
//       //     </div>

//       //     {/* RIGHT SIDE */}
//       //     <div>
//       //       <h3 className="text-2xl font-semibold mb-6 text-white">
//       //         FullStack Developer & Computer Science Engineer
//       //       </h3>

//       //       <p className="text-slate-400 italic mb-6">
//       //         Creating intuitive digital experiences with modern full-stack tech.
//       //       </p>

//       //       <div className="space-y-4 text-slate-300">
//       //         <div className="flex gap-3 items-center">
//       //           <Calendar size={18} />
//       //           <span>Birthday: <strong>15 Nov 2006</strong></span>
//       //         </div>

//       //         <div className="flex gap-3 items-center">
//       //           <Phone size={18} />
//       //           <span>Phone: <strong>+91 8072807929</strong></span>
//       //         </div>

//       //         <div className="flex gap-3 items-center">
//       //           <MapPin size={18} />
//       //           <span>Address: <strong>Thoothukudi, Tamil Nadu</strong></span>
//       //         </div>

//       //         <div className="flex gap-3 items-center">
//       //           <GraduationCap size={18} />
//       //           <span>
//       //             Degree: <strong>B.TECH – Computer Science and Business Systems</strong>
//       //           </span>
//       //         </div>

//       //         <div className="flex gap-3 items-center">
//       //           <Mail size={18} />
//       //           <span>Email: <strong>baskerkmmpb@gmail.com</strong></span>
//       //         </div>
//       //       </div>
// //           </div>
// //         </div>
// //       </div>


// //       {/* EDUCATION SECTION */}
// //       <div className="mt-20 flex flex-col items-center">
// //         <h2 className="text-4xl font-bold mb-10 text-center">Education</h2>

// //         {/* Center container */}
// //         <div className="relative mx-auto">

// //           {/* Vertical line */}
// //           <div className="absolute left-1 top-0 h-full border-l-2 border-slate-600"></div>

// //           {/* Timeline items */}
// //           <div className="space-y-14 mt-1">

// //             {/* SSLC */}
// //             <div className="relative pl-16">
// //               <div className="absolute left-1 -translate-x-1/2 top-1 w-4 h-4 bg-blue-400 rounded-full border-2 border-slate-900"></div>

// //               <h3 className="text-xl font-semibold text-white">SSLC</h3>
// //               <p className="text-slate-300 font-medium">CM Higher Secondary School</p>
// //               <p className="text-slate-400 text-sm">Score: 100% – Thoothukudi</p>
// //             </div>

// //             {/* HSC */}
// //             <div className="relative pl-16">
// //               <div className="absolute left-1 -translate-x-1/2 top-1 w-4 h-4 bg-blue-400 rounded-full border-2 border-slate-900"></div>

// //               <h3 className="text-xl font-semibold text-white">Higher Secondary</h3>
// //               <p className="text-slate-300 font-medium">Karapettai Nadar Boys Higher Secondary School</p>
// //               <p className="text-slate-400 text-sm">Score: 91.33% – Thoothukudi</p>
// //             </div>

// //             {/* UG */}
// //             <div className="relative pl-16">
// //               <div className="absolute left-1 -translate-x-1/2 top-1 w-4 h-4 bg-blue-400 rounded-full border-2 border-slate-900"></div>

// //               <h3 className="text-xl font-semibold text-white">UG – B.TECH CSBS</h3>
// //               <p className="text-slate-300 font-medium">Rajalaksmi Institute of Technology</p>
// //               <p className="text-slate-400 text-sm">Autonomous – Chennai</p>
// //             </div>

// //             {/* Internship */}
// //             <div className="relative pl-16">
// //               <div className="absolute left-1 -translate-x-1/2 top-1 w-4 h-4 bg-blue-400 rounded-full border-2 border-slate-900"></div>

// //               <h3 className="text-xl font-semibold text-white">Internship</h3>
// //               <p className="text-slate-300 font-medium">Full-Stack Developer Intern</p>
// //               <p className="text-slate-400 text-sm">Postulate Info Tech Pvt Ltd (Tuticorin)</p>
// //             </div>

// //           </div>
// //         </div>
// //       </div>
      
// //     </section>
     
// //        <div className="w-full relative mt-20">
// //         <h3 className="text-center text-sm uppercase tracking-widest text-slate-500 font-semibold mb-10">
// //           Technologies & Tools
// //         </h3>

// //         <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-dark/0 to-transparent z-10 pointer-events-none"></div>
// //         <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-dark/0 to-transparent z-10 pointer-events-none"></div>
        
// //         <div className="flex w-full overflow-hidden hover:[animation-play-state:paused] py-4">
// //           <div className="flex animate-infinite-scroll min-w-full justify-around">
// //             {skills.map((skill, index) => (
// //               <SkillItem key={`a-${index}`} skill={skill} />
// //             ))}
// //           </div>
// //           <div
// //             className="flex animate-infinite-scroll min-w-full justify-around"
// //             aria-hidden="true"
// //           >
// //             {skills.map((skill, index) => (
// //               <SkillItem key={`b-${index}`} skill={skill} />
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //        );
// // };


//     // <section id="about" className="py-24 px-6 overflow-hidden relative">

//     //   {/* TITLE */}
//     //   <div className="max-w-4xl mx-auto mb-20">
//     //     <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
//     //       <span className="text-primary">01.</span> About Me
//     //     </h2>

//     //     {/* ABOUT BOX (New Design) */}
//     //     <div className="relative bg-[#0a0f1f]/60 backdrop-blur-xl border border-slate-700/50 p-10 rounded-3xl shadow-xl glass-panel">

//     //       {/* Top gradient bar */}
//     //       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary opacity-60 rounded-t-3xl"></div>

//     //       <p className="text-slate-300 text-lg leading-relaxed whitespace-pre-line">
//     //         {data.about}
//     //       </p>

//     //       {/* PERSONAL INFO ROW */}
//     //       <div className="grid md:grid-cols-2 gap-10 mt-10">

//     //         <div className="space-y-4 text-slate-300">
//     //           <div className="flex items-center gap-3"><Calendar size={18}/> Birthday: <strong>15 Nov 2006</strong></div>
//     //           <div className="flex items-center gap-3"><Phone size={18}/> Phone: <strong>+91 8072807929</strong></div>
//     //           <div className="flex items-center gap-3"><Mail size={18}/> Email: <strong>baskerkmmpb@gmail.com</strong></div>
//     //         </div>

//     //         <div className="space-y-4 text-slate-300">
//     //           <div className="flex items-center gap-3"><MapPin size={18}/> Thoothukudi, Tamil Nadu</div>
//     //           <div className="flex items-center gap-3"><GraduationCap size={18}/> B.TECH – CSBS</div>
//     //           <p className="text-slate-400 italic">FullStack Developer & UI/UX Enthusiast</p>
//     //         </div>

//     //       </div>
//     //     </div>
//     //   </div>


//     //   {/* EDUCATION SECTION */}
//     //   <div className="mt-20 flex flex-col items-center">
//     //     <h2 className="text-3xl font-bold mb-10 text-center">Education</h2>

//     //     <div className="relative mx-auto">

//     //       {/* Center Vertical Line */}
//     //       <div className="absolute left-1/2 top-0 h-full border-l-2 border-slate-700"></div>

//     //       <div className="space-y-14">

//     //         {/* SSLC */}
//     //         <div className="relative pl-20">
//     //           <div className="absolute left-1/2 -translate-x-1/2 top-1 w-4 h-4 bg-blue-400 rounded-full border-2 border-slate-900"></div>
//     //           <h3 className="text-xl font-semibold text-white">SSLC</h3>
//     //           <p className="text-slate-300 font-medium">CM Higher Secondary School</p>
//     //           <p className="text-slate-400 text-sm">Score: 100% – Thoothukudi</p>
//     //         </div>

//     //         {/* HSC */}
//     //         <div className="relative pl-20">
//     //           <div className="absolute left-1/2 -translate-x-1/2 top-1 w-4 h-4 bg-blue-400 rounded-full border-2 border-slate-900"></div>
//     //           <h3 className="text-xl font-semibold text-white">Higher Secondary</h3>
//     //           <p className="text-slate-300 font-medium">Karapettai Nadar Boys Higher Secondary School</p>
//     //           <p className="text-slate-400 text-sm">Score: 91.33% – Thoothukudi</p>
//     //         </div>

//     //         {/* UG */}
//     //         <div className="relative pl-20">
//     //           <div className="absolute left-1/2 -translate-x-1/2 top-1 w-4 h-4 bg-blue-400 rounded-full border-2 border-slate-900"></div>
//     //           <h3 className="text-xl font-semibold text-white">B.TECH – CSBS</h3>
//     //           <p className="text-slate-300 font-medium">Rajalaksmi Institute of Technology</p>
//     //           <p className="text-slate-400 text-sm">Autonomous – Chennai</p>
//     //         </div>

//     //         {/* Internship */}
//     //         <div className="relative pl-20">
//     //           <div className="absolute left-1/2 -translate-x-1/2 top-1 w-4 h-4 bg-blue-400 rounded-full border-2 border-slate-900"></div>
//     //           <h3 className="text-xl font-semibold text-white">Internship</h3>
//     //           <p className="text-slate-300 font-medium">Full-Stack Developer Intern</p>
//     //           <p className="text-slate-400 text-sm">Postulate Info Tech Pvt Ltd (Tuticorin)</p>
//     //         </div>

//     //       </div>
//     //     </div>
//     //   </div>


//     //   {/* SKILLS SECTION (UNCHANGED) */}
//       // <div className="w-full relative mt-20">
//       //   <h3 className="text-center text-sm uppercase tracking-widest text-slate-500 font-semibold mb-10">
//       //     Technologies & Tools
//       //   </h3>

//       //   <div className="absolute left-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-r from-dark/0 to-transparent z-10 pointer-events-none"></div>
//       //   <div className="absolute right-0 top-0 bottom-0 w-24 md:w-48 bg-gradient-to-l from-dark/0 to-transparent z-10 pointer-events-none"></div>
        
//       //   <div className="flex w-full overflow-hidden hover:[animation-play-state:paused] py-4">
//       //     <div className="flex animate-infinite-scroll min-w-full justify-around">
//       //       {skills.map((skill, index) => (
//       //         <SkillItem key={`a-${index}`} skill={skill} />
//       //       ))}
//       //     </div>
//       //     <div
//       //       className="flex animate-infinite-scroll min-w-full justify-around"
//       //       aria-hidden="true"
//       //     >
//       //       {skills.map((skill, index) => (
//       //         <SkillItem key={`b-${index}`} skill={skill} />
//       //       ))}
//       //     </div>
//       //   </div>
//       // </div>

//     // </section>
// //   );
// // };

// import React from "react";
// import { ProfileData } from "../types";

// interface AboutProps {
//   data: ProfileData;
// }

// // ------------------------- SKILL ICON MAP -------------------------
// const getSkillSlug = (skill: string) => {
//   const s = skill.toLowerCase();
//   const map: Record<string, string> = {
//     "c++": "cplusplus",
//     "c#": "csharp",
//     ".net": "dotnet",
//     "next.js": "nextdotjs",
//     "node.js": "nodedotjs",
//     "react native": "react",
//     "vue.js": "vuedotjs",
//     "aws": "amazonaws",
//     "html": "html5",
//     "gemini api": "google",
//     "tailwind css": "tailwindcss",
//     "docker": "docker",
//     "figma": "figma",
//     "graphql": "graphql",
//     "mongodb": "mongodb",
//     "mysql": "mysql",
//     "github desktop": "github",
//     "wamp": "apache",
//     "postman": "postman",
//     "express.js": "express",
//     "bootstrap": "bootstrap",
//     "javascript": "javascript",
//   };

//   if (map[s]) return map[s];
//   return s.replace(/[^a-z0-9]/g, "");
// };

// // ------------------------- SKILL ICON COMPONENT -------------------------
// const SkillItem = ({ skill }: { skill: string }) => {
//   const [error, setError] = React.useState(false);
//   const slug = getSkillSlug(skill);

//   if (error) {
//     return (
//       <div className="px-4 py-2 bg-slate-800/80 backdrop-blur-sm rounded-lg border border-slate-700 text-slate-300 font-mono text-sm shadow-lg">
//         {skill}
//       </div>
//     );
//   }

//   return (
//     <div className="group flex flex-col items-center gap-3 mx-6 select-none">
//       <div className="w-20 h-20 flex items-center justify-center bg-slate-800/40 
//         backdrop-blur-md rounded-2xl border border-slate-700/50 
//         group-hover:border-primary/50 group-hover:bg-slate-800/60 
//         transition-all duration-300 shadow-lg shadow-black/20">
//         <img
//           src={`https://cdn.simpleicons.org/${slug}`}
//           alt={skill}
//           className="w-10 h-10 transition-all duration-300 group-hover:scale-110 
//             group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
//           onError={() => setError(true)}
//         />
//       </div>
//       <span className="text-xs font-medium text-slate-400 group-hover:text-primary transition-colors">
//         {skill}
//       </span>
//     </div>
//   );
// };

// // =======================================================================
// //                             MAIN COMPONENT
// // =======================================================================

// export const About: React.FC<AboutProps> = ({ data }) => {
//   const skills =
//     data.skills.length < 10
//       ? [...data.skills, ...data.skills, ...data.skills]
//       : data.skills;

//   return (
//     <section id="about" className="py-24 px-6 overflow-hidden relative">

//       {/* ---------------------- ABOUT SECTION ---------------------- */}
//         <div className="relative bg-[#0a0f1f]/60 backdrop-blur-xl border border-slate-700/50 p-10 rounded-2xl shadow-xl">
        
//         {/* Top blue line */}
//         <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-400 to-blue-200 rounded-t-2xl"></div>

//         {/* Content */}
//         <div className="grid md:grid-cols-2 gap-12 mt-4">

//           {/* LEFT SIDE */}
//           <div className="space-y-6 text-slate-300 leading-relaxed">
//             <p>
//               My name is <strong className="text-white">Basker K</strong>, and I am a passionate 
//               <strong className="text-white"> Full-Stack Developer</strong> with hands-on experience in building 
//               modern web applications using React, Node.js, Express, MongoDB, and MySQL.
//             </p>

//             <p>
//               I enjoy exploring new technologies and love building real-world applications that 
//               solve meaningful problems. I have strong skills in C, C++, JavaScript, and Python, 
//               and I have worked on IoT systems, automation tools, biometric systems, and dashboard applications.
//             </p>

//             <p>
//               I also love UI/UX and spend time designing interfaces using Canva, Figma, and Photoshop. 
//               Always excited to learn, grow, and build innovative digital experiences.
//             </p>
//           </div>

//           {/* RIGHT SIDE */}
//           <div>
//             <h3 className="text-2xl font-semibold mb-6 text-white">
//               FullStack Developer & Computer Science Engineer
//             </h3>

//             <p className="text-slate-400 italic mb-6">
//               Creating intuitive digital experiences with modern full-stack tech.
//             </p>

//             <div className="space-y-4 text-slate-300">
//               <div className="flex gap-3 items-center">
//                 <Calendar size={18} />
//                 <span>Birthday: <strong>15 Nov 2006</strong></span>
//               </div>

//               <div className="flex gap-3 items-center">
//                 <Phone size={18} />
//                 <span>Phone: <strong>+91 8072807929</strong></span>
//               </div>

//               <div className="flex gap-3 items-center">
//                 <MapPin size={18} />
//                 <span>Address: <strong>Thoothukudi, Tamil Nadu</strong></span>
//               </div>

//               <div className="flex gap-3 items-center">
//                 <GraduationCap size={18} />
//                 <span>
//                   Degree: <strong>B.TECH – Computer Science and Business Systems</strong>
//                 </span>
//               </div>

//               <div className="flex gap-3 items-center">
//                 <Mail size={18} />
//                 <span>Email: <strong>baskerkmmpb@gmail.com</strong></span>
//               </div>
//             </div>

//       {/* ---------------------- SKILL SET FULL-WIDTH SCROLL ---------------------- */}
//       <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-10">
//         <h3 className="text-center text-sm uppercase tracking-widest text-slate-500 font-semibold mb-10">
//           Technologies & Tools
//         </h3>

//         {/* Fade gradients */}
//         <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark to-transparent pointer-events-none"></div>
//         <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark to-transparent pointer-events-none"></div>

//         <div className="flex overflow-hidden hover:[animation-play-state:paused] py-4">
//           <div className="flex animate-infinite-scroll min-w-full justify-around">
//             {skills.map((skill, i) => (
//               <SkillItem key={`a-${i}`} skill={skill} />
//             ))}
//           </div>
//           <div
//             className="flex animate-infinite-scroll min-w-full justify-around"
//             aria-hidden="true"
//           >
//             {skills.map((skill, i) => (
//               <SkillItem key={`b-${i}`} skill={skill} />
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ---------------------- EDUCATION TIMELINE ---------------------- */}
//       <div className="mt-32 flex flex-col items-center">
//         <h2 className="text-4xl font-bold mb-14 text-center">Education</h2>

//         <div className="relative w-full max-w-3xl">

//           {/* Vertical Line */}
//           <div className="absolute left-1/2 top-0 bottom-0 border-l-2 border-slate-600"></div>

//           <div className="space-y-16">

//             {/* SSLC */}
//             <div className="relative pl-20 pr-20">
//               <div className="absolute left-1/2 -translate-x-1/2 top-0 
//                 w-5 h-5 bg-primary rounded-full border-4 border-slate-900"></div>

//               <h3 className="text-xl font-semibold text-white text-center">SSLC</h3>
//               <p className="text-slate-300 font-medium text-center">
//                 CM Higher Secondary School
//               </p>
//               <p className="text-slate-400 text-sm text-center">
//                 Score: 100% — Thoothukudi
//               </p>
//             </div>

//             {/* HSC */}
//             <div className="relative pl-20 pr-20">
//               <div className="absolute left-1/2 -translate-x-1/2 top-0 
//                 w-5 h-5 bg-primary rounded-full border-4 border-slate-900"></div>

//               <h3 className="text-xl font-semibold text-white text-center">
//                 Higher Secondary
//               </h3>
//               <p className="text-slate-300 font-medium text-center">
//                 Karapettai Nadar Boys Higher Secondary School
//               </p>
//               <p className="text-slate-400 text-sm text-center">
//                 Score: 91.33% — Thoothukudi
//               </p>
//             </div>

//             {/* UG */}
//             <div classAny missed[61G
// Oops. Let's resume.


// ```tsx
//             {/* UG */}
//             <div className="relative pl-20 pr-20">
//               <div className="absolute left-1/2 -translate-x-1/2 top-0 
//                 w-5 h-5 bg-primary rounded-full border-4 border-slate-900"></div>

//               <h3 className="text-xl font-semibold text-white text-center">
//                 UG — B.Tech CSBS
//               </h3>
//               <p className="text-slate-300 font-medium text-center">
//                 Rajalakshmi Institute of Technology
//               </p>
//               <p className="text-slate-400 text-sm text-center">
//                 Autonomous — Chennai
//               </p>
//             </div>

//             {/* Internship */}
//             <div className="relative pl-20 pr-20">
//               <div className="absolute left-1/2 -translate-x-1/2 top-0 
//                 w-5 h-5 bg-primary rounded-full border-4 border-slate-900"></div>

//               <h3 className="text-xl font-semibold text-white text-center">
//                 Internship
//               </h3>
//               <p className="text-slate-300 font-medium text-center">
//                 Full-Stack Developer Intern
//               </p>
//               <p className="text-slate-400 text-sm text-center">
//                 Postulate Info Tech Pvt Ltd (Tuticorin)
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//     </section>
//   );
// };
import React from "react";
import { ProfileData } from "../types";
import TypingText from "./TypingText";  // adjust path
import LoopTypingText from "./LoopTypingText";



// Icons
import { Calendar, Phone, Mail, MapPin, GraduationCap } from "lucide-react";

interface AboutProps {
  data: ProfileData;
}

// ------------------------- SKILL ICON MAP -------------------------
const getSkillSlug = (skill: string) => {
  const s = skill.toLowerCase();
  const map: Record<string, string> = {
    "c++": "cplusplus",
    "c#": "csharp",
    ".net": "dotnet",
    "next.js": "nextdotjs",
    "node.js": "nodedotjs",
    "react native": "react",
    "vue.js": "vuedotjs",
    "aws": "amazonaws",
    "html": "html5",
    "gemini api": "google",
    "tailwind css": "tailwindcss",
    "docker": "docker",
    "figma": "figma",
    "graphql": "graphql",
    "mongodb": "mongodb",
    "mysql": "mysql",
    "github desktop": "github",
    "wamp": "apache",
    "postman": "postman",
    "express.js": "express",
    "bootstrap": "bootstrap",
    "javascript": "javascript",
  };

  if (map[s]) return map[s];
  return s.replace(/[^a-z0-9]/g, "");
};

// ------------------------- SKILL ITEM -------------------------
const SkillItem = ({ skill }: { skill: string }) => {
  const [error, setError] = React.useState(false);
  const slug = getSkillSlug(skill);

  if (error) {
    return (
      <div className="px-4 py-2 bg-slate-800/80 backdrop-blur-sm rounded-lg border border-slate-700 text-slate-300 font-mono text-sm shadow-lg">
        {skill}
      </div>
    );
  }

  return (
    <div className="group flex flex-col items-center gap-3 mx-6 select-none">
      <div className="w-20 h-20 flex items-center justify-center bg-slate-800/40 
        backdrop-blur-md rounded-2xl border border-slate-700/50 
        group-hover:border-primary/50 group-hover:bg-slate-800/60 
        transition-all duration-300 shadow-lg shadow-black/20">
        <img
          src={`https://cdn.simpleicons.org/${slug}`}
          alt={skill}
          className="w-10 h-10 transition-all duration-300 group-hover:scale-110 
            group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
          onError={() => setError(true)}
        />
      </div>
      <span className="text-xs font-medium text-slate-400 group-hover:text-primary transition-colors">
        {skill}
      </span>
    </div>
  );
};

// =======================================================================
//                              MAIN COMPONENT
// =======================================================================

export const About: React.FC<AboutProps> = ({ data }) => {
  const skills =
    data.skills.length < 10
      ? [...data.skills, ...data.skills, ...data.skills]
      : data.skills;

  return (
    <>
    <section id="about" className="py-24 px-6 overflow-hidden relative flex justify-center">
 <div className="w-full max-w-6xl mx-auto">

 {/* ← CENTERED, LIMITED WIDTH */}

    <h2 className="text-4xl font-extrabold mb-10 flex items-center gap-2">
      <span className="text-blue-400">01.</span> About Me
    </h2>

    {/* ---------------------- ABOUT BOX ---------------------- */}
    <div className="relative bg-[#0a0f1f]/60 backdrop-blur-xl border border-slate-800/60 p-10 rounded-2xl shadow-xl">

      {/* Top Blue Line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-400 to-blue-200 rounded-t-2xl"></div>

      <div className="grid md:grid-cols-2 gap-12">

        {/* LEFT SIDE TEXT */}
        <div className="space-y-6 text-slate-300 leading-relaxed">
          <p>
            My name is <strong className="text-white">Basker K</strong>, and I am a passionate 
            <strong className="text-white"> Full-Stack Developer</strong> experienced in building 
            modern web applications using React, Node.js, Express, MongoDB, and MySQL.
          </p>

          <p>
            I enjoy exploring new technologies and creating real-world applications that solve 
            meaningful problems. I have strong skills in C, C++, JavaScript, and Python, and I 
            have developed IoT systems, automation tools, biometric systems, and dashboards.
          </p>

          <p>
            I also enjoy UI/UX design and work with Canva, Figma, and Photoshop to craft clean 
            and modern interfaces.
          </p>
        </div>

        {/* RIGHT SIDE DETAILS */}
        <div>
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
    delay={1500}
  />
</h3>

          <p className="text-slate-400 italic mb-6">
            Creating intuitive digital experiences with modern full-stack technologies.
          </p>

          <div className="space-y-4 text-slate-300">
            <div className="flex gap-3 items-center">
              <Calendar size={18} />
              <span>Birthday: <strong>15 Nov 2006</strong></span>
            </div>

            <div className="flex gap-3 items-center">
              <Phone size={18} />
              <span>Phone: <strong>+91 8072807929</strong></span>
            </div>

            <div className="flex gap-3 items-center">
              <MapPin size={18} />
              <span>Address: <strong>Thoothukudi, Tamil Nadu</strong></span>
            </div>

            <div className="flex gap-3 items-center">
              <GraduationCap size={18} />
              <span>
                Degree: <strong>B.TECH – Computer Science and Business Systems</strong>
              </span>
            </div>

            <div className="flex gap-3 items-center">
              <Mail size={18} />
              <span>Email: <strong>baskerkmmpb@gmail.com</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</section>
{/* ---------------------- EDUCATION TIMELINE ---------------------- */}
      <div className="mt-32 flex flex-col items-center">
        <h2 className="text-4xl font-bold mb-14 text-center">Education</h2>

        <div className="relative w-full max-w-3xl">
          {/* Vertical Line */}
          <div className="absolute left-10 top-0 bottom-0 border-l-2 border-slate-600"></div>

          <div className="space-y-16">

            {/* SSLC */}
            <div className="relative px-20 text-center">
              <div className="absolute left-10 -translate-x-1/2 top-0 
                w-5 h-5 bg-primary rounded-full border-4 border-slate-900"></div>

              <h3 className="text-xl font-semibold text-white">SSLC</h3>
              <p className="text-slate-300 font-medium">CM Higher Secondary School</p>
              <p className="text-slate-400 text-sm">Score: 100% — Thoothukudi</p>
            </div>

            {/* HSC */}
            <div className="relative px-20 text-center">
              <div className="absolute left-10 -translate-x-1/2 top-0 
                w-5 h-5 bg-primary rounded-full border-4 border-slate-900"></div>

              <h3 className="text-xl font-semibold text-white">Higher Secondary</h3>
              <p className="text-slate-300 font-medium">Karapettai Nadar Boys Higher Secondary School</p>
              <p className="text-slate-400 text-sm">Score: 91.33% — Thoothukudi</p>
            </div>

            {/* UG */}
            <div className="relative px-20 text-center">
              <div className="absolute left-10 -translate-x-1/2 top-0 
                w-5 h-5 bg-primary rounded-full border-4 border-slate-900"></div>

              <h3 className="text-xl font-semibold text-white">UG — B.Tech CSBS</h3>
              <p className="text-slate-300 font-medium">Rajalakshmi Institute of Technology</p>
              <p className="text-slate-400 text-sm">Autonomous — Chennai</p>
            </div>

            {/* Internship */}
            <div className="relative px-20 text-center">
              <div className="absolute left-10 -translate-x-1/2 top-0 
                w-5 h-5 bg-primary rounded-full border-4 border-slate-900"></div>

              <h3 className="text-xl font-semibold text-white">Internship</h3>
              <p className="text-slate-300 font-medium">Full-Stack Developer Intern</p>
              <p className="text-slate-400 text-sm">Postulate Info Tech Pvt Ltd (Tuticorin)</p>
            </div>

          </div>
        </div>
      </div>
    {/* <section class="skills-section" id="skills" data-aos="fade-up">
  <h2 class="skills-title">Skills</h2>

  <p class="skills-description">
    Skilled Full-Stack Developer with strong expertise in both frontend and backend technologies.
    Experienced in building modern web applications, mobile apps, IoT systems, and scalable APIs.
    Passionate about clean UI/UX, optimized performance, and delivering end-to-end solutions.
  </p>

  <div class="skills-grid">

   
    <div class="skill-item">
      <div class="skill-label">HTML <span>100%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:100%"></div></div>
    </div>

    <div class="skill-item">
      <div class="skill-label">CSS <span>95%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:95%"></div></div>
    </div>

    <div class="skill-item">
      <div class="skill-label">JavaScript <span>90%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:90%"></div></div>
    </div>


    <div class="skill-item">
      <div class="skill-label">React.js <span>90%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:90%"></div></div>
    </div>

    <div class="skill-item">
      <div class="skill-label">Node.js / Express.js <span>85%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:85%"></div></div>
    </div>

    <div class="skill-item">
      <div class="skill-label">MongoDB / MySQL <span>90%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:90%"></div></div>
    </div>

   
    <div class="skill-item">
      <div class="skill-label">PHP / Laravel <span>80%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:80%"></div></div>
    </div>

    <div class="skill-item">
      <div class="skill-label">Firebase / Auth <span>85%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:85%"></div></div>
    </div>

    <div class="skill-item">
      <div class="skill-label">Python <span>75%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:75%"></div></div>
    </div>

  
    <div class="skill-item">
      <div class="skill-label">C / C++ <span>80%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:80%"></div></div>
    </div>

    <div class="skill-item">
      <div class="skill-label">Git / GitHub / Postman <span>95%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:95%"></div></div>
    </div>

    <div class="skill-item">
      <div class="skill-label">IoT (ESP32 / ESP8266 / Blynk / ThingSpeak) <span>95%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:95%"></div></div>
    </div>

   
    <div class="skill-item">
      <div class="skill-label">Flutter / React Native <span>85%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:85%"></div></div>
    </div>

    <div class="skill-item">
      <div class="skill-label">UI/UX (Figma / Photoshop) <span>95%</span></div>
      <div class="progress-bar"><div class="progress-fill" style="--progress:95%"></div></div>
    </div>

  </div>
</section> */}




      {/* ---------------------- SKILL SET FULL WIDTH ---------------------- */}
      <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-16 mt-20">
        <h3 className="text-center text-sm uppercase tracking-widest text-slate-500 font-semibold mb-10">
          Technologies & Tools
        </h3>

        {/* Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0f1f] to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0f1f] to-transparent pointer-events-none"></div>

        <div className="flex overflow-hidden hover:[animation-play-state:paused] py-4">
          <div className="flex animate-infinite-scroll min-w-full justify-around">
            {skills.map((skill, i) => (
              <SkillItem key={`a-${i}`} skill={skill} />
            ))}
          </div>
          <div className="flex animate-infinite-scroll min-w-full justify-around" aria-hidden="true">
            {skills.map((skill, i) => (
              <SkillItem key={`b-${i}`} skill={skill} />
            ))}
          </div>
        </div>
      </div>

      

 
    </>
  );
};
