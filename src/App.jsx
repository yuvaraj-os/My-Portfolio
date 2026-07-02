import React, { useState, useEffect, useRef } from "react";
import "./App.css";
import "./index.css";  

// Images
import myImage from "./assets/myImage.jpg";
import jobportal from "./assets/jobpo.jpg";
import Mahabs1 from "./assets/Mahabs1.jpeg";
import vendor from "./assets/vendor.jpg";
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import emailjs from '@emailjs/browser';
// Icons
import {
  FaChalkboard,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaPython,
} from "react-icons/fa";
import { TbBrandJavascript } from "react-icons/tb";

import { BsBrowserSafari } from "react-icons/bs";
import { GoArrowRight } from "react-icons/go";
import { VscDebugBreakpointLog } from "react-icons/vsc";

import {
  SiTypescript,
  SiNextdotjs,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";

// Skills Data
const skillsData = [
  {
    name: "React.js",
    percentage: 92,
    color: "#00E5FF",
    icon: <FaReact />,
  },
  {
    name: "Node.js",
    percentage: 88,
    color: "#A3FF12",
    icon: <FaNodeJs />,
  },
  {
    name: "JavaScript",
    percentage: 91,
    color: "#FFD500",
    icon: <TbBrandJavascript />,
  },

  {
    name: "Next.js",
    percentage: 90,
    color: "#FFFFFF",
    icon: <SiNextdotjs />,
  },
  {
    name: "Tailwind CSS",
    percentage: 95,
    color: "#00F7FF",
    icon: <SiTailwindcss />,
  },
  {
    name: "MongoDB",
    percentage: 80,
    color: "#6CFF2E",
    icon: <SiMongodb />,
  },

  {
    name: "Git & GitHub",
    percentage: 93,
    color: "#FF7B00",
    icon: <FaGitAlt />,
  },
  {
    name: "TypeScript",
    percentage: 85,
    color: "#1F8FFF",
    icon: <SiTypescript />,
  },
];
// =========================================================grphicsheader
const SKILLS = ["UI / UX Design", "React / Frontend", "Visual Design", "Tailwind CSS"];
const WAVE_HEIGHTS = [6, 10, 18, 22, 14, 8, 20, 16, 12, 22, 10, 8, 16, 20, 12, 6, 18, 22, 10, 14];

function ParticleCanvas() {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const W = () => canvas.width / window.devicePixelRatio;
    const H = () => canvas.height / window.devicePixelRatio;

    const pts = Array.from({ length: 42 }, () => ({
      x: Math.random() * W(),
      y: Math.random() * H(),
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.5 + 0.5,
    }));

    const draw = () => {
      const w = W(), h = H();
      ctx.clearRect(0, 0, w, h);

      pts.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(127,119,221,0.4)";
        ctx.fill();
      });

      pts.forEach((a, i) =>
        pts.slice(i + 1).forEach((b) => {
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(127,119,221,${0.13 * (1 - d / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        })
      );

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}

function WaveBar({ height, delay }) {
  return (
    <div
      style={{
        width: 5,
        borderRadius: 3,
        background: "#7F77DD",
        opacity: 0.7,
        height,
        animation: `waveBar ${0.8 + Math.random() * 0.8}s ${delay}s ease-in-out infinite`,
      }}
    />
  );
}

function SpinningRing() {
  return (
    <svg
      style={{
        position: "absolute",
        inset: -14,
        width: 100,
        height: 100,
        animation: "spinSlow 8s linear infinite",
        pointerEvents: "none",
      }}
      viewBox="0 0 100 100"
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="none"
        stroke="#7F77DD"
        strokeWidth="0.75"
        strokeDasharray="6 10"
        opacity="0.5"
      />
    </svg>
  );
}

// Skills Component
const SkillsSection = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (


    <div className="w-full max-w-5xl mx-auto my-12 p-6 sm:p-8 rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
      <h2 className="text-3xl font-bold text-center mb-8 text-black">
        Technical Expertise
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {skillsData.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2 text-white">
                <span
                  className="text-xl"
                  style={{ color: skill.color }}
                >

                  {skill.icon}
                </span>
                <span>{skill.name}</span>
              </div>

              <span className="text-gray-300">
                {skill.percentage}%
              </span>
            </div>

            <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: animate ? `${skill.percentage}%` : "0%",
                  backgroundColor: skill.color,
                }}
              />
            </div>
          </div>

        ))}
      </div>
    </div>
  );
};
// -----------------------------------email--------------------
const Contact = ({ darkmode }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sendStatus, setSendStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSendStatus(null);
    try {
      await emailjs.send(
        "service_qrdtu7i",
        "template_o3drsqq",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        "5UVpZifUe1qItz8Dm"
      );
      setSendStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error("Error sending message:", error);
      setSendStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={`w-full flex  justify-center p-6 rounded-2xl mt-10
      ${darkmode ? "bg-black text-white" : "bg-gray-300 text-black"}`}>
      <div className={`w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-8 rounded-2xl overflow-hidden
        ${darkmode ? "bg-slate-900/50 border border-slate-800" : "bg-white border border-gray-200"}`}>

        {/* Left Panel */}
        <div className={`md:col-span-5 p-8 md:p-12 flex flex-col justify-between
          ${darkmode ? "bg-black text-white" : "bg-gradient-to-br from-indigo-600 to-purple-700 text-white"}`}>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight mb-2">Let's Connect</h2>
            <p className="text-indigo-100 text-sm md:text-base mb-8">
              Have a project in mind or just want to chat? Drop a message!
            </p>
            <div className="space-y-6">
              <div className="flex items-center space-x-4 hover:translate-x-2 transition-transform duration-300">
                <div className="p-3 bg-white/10 rounded-xl"><Phone size={22} /></div>
                <div>
                  <p className="text-xs text-indigo-200 uppercase tracking-wider font-semibold">Call Me</p>
                  <a href="tel:+919944659602" className="text-white font-medium hover:underline">+91 9944659602</a>
                </div>
              </div>
              <div className="flex items-center space-x-4 hover:translate-x-2 transition-transform duration-300">
                <div className="p-3 bg-white/10 rounded-xl"><Mail size={22} /></div>
                <div>
                  <p className="text-xs text-indigo-200 uppercase tracking-wider font-semibold">Email Me</p>
                  <a href="mailto:yuvaraj4664yuva@gmail.com" className="text-white font-medium hover:underline break-all">
                    yuvaraj4664yuva@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-4 hover:translate-x-2 transition-transform duration-300">
                <div className="p-3 bg-white/10 rounded-xl"><MapPin size={22} /></div>
                <div>
                  <p className="text-xs text-indigo-200 uppercase tracking-wider font-semibold">Location</p>
                  <p className="text-white font-medium">Chennai, India</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-6 border-t border-white/10 text-xs text-indigo-200">
            Available for freelance & full-time roles.
          </div>
        </div>

        {/* Right Panel - Form */}
        <form onSubmit={handleSubmit} className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Name */}
            <div className="relative">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder=" "
                className={`peer w-full rounded-xl px-4 py-3.5 border outline-none transition-all
                  ${darkmode ? "bg-slate-800/50 border-slate-700 text-white" : "bg-gray-100 border-gray-300 text-black"}`}
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all
                peer-focus:top-0 peer-focus:text-xs peer-focus:text-indigo-400
                peer-[&:not(:placeholder-shown)]:top-0 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-indigo-400
                bg-white px-1 rounded">
                Your Name
              </label>
            </div>
            {/* Email */}
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder=" "
                className={`peer w-full rounded-xl px-4 py-3.5 border outline-none transition-all
                  ${darkmode ? "bg-slate-800/50 border-slate-700 text-white" : "bg-gray-100 border-gray-300 text-black"}`}
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all
                peer-focus:top-0 peer-focus:text-xs peer-focus:text-indigo-400
                peer-[&:not(:placeholder-shown)]:top-0 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-indigo-400
                bg-white px-1 rounded">
                Email Address
              </label>
            </div>
          </div>

          {/* Subject */}
          <div className="relative">
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder=" "
              className={`peer w-full rounded-xl px-4 py-3.5 border outline-none transition-all
                ${darkmode ? "bg-slate-800/50 border-slate-700 text-white" : "bg-gray-100 border-gray-300 text-black"}`}
            />
            <label className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none transition-all
              peer-focus:top-0 peer-focus:text-xs peer-focus:text-indigo-400
              peer-[&:not(:placeholder-shown)]:top-0 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-indigo-400
              bg-white px-1 rounded">
              Subject
            </label>
          </div>

          {/* Message */}
          <div className="relative">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="4"
              placeholder=" "
              className={`peer w-full rounded-xl px-4 py-3.5 border outline-none transition-all resize-none
                ${darkmode ? "bg-slate-800/50 border-slate-700 text-white" : "bg-gray-100 border-gray-300 text-black"}`}
            />
            <label className="absolute left-4 top-4 text-slate-400 text-sm pointer-events-none transition-all
              peer-focus:top-0 peer-focus:text-xs peer-focus:text-indigo-400
              peer-[&:not(:placeholder-shown)]:top-0 peer-[&:not(:placeholder-shown)]:text-xs peer-[&:not(:placeholder-shown)]:text-indigo-400
              bg-white px-1 rounded">
              Message
            </label>
          </div>

          {/* Submit */}
   <button
  type="submit"
  disabled={isSubmitting}
  className="w-full sm:w-auto self-end flex items-center justify-center gap-2
    bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700
    text-white font-medium py-3.5 px-8 rounded-xl shadow-lg
    active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed group"
>
  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
  <Send size={16} className={`transition-transform ${isSubmitting ? 'translate-x-1 -translate-y-1' : 'group-hover:translate-x-1 group-hover:-translate-y-1'}`} />
</button>

{sendStatus === 'success' && (
  <p className="text-green-500 text-sm font-medium">✓ Message sent successfully!</p>
)}
{sendStatus === 'error' && (
  <p className="text-red-500 text-sm font-medium">✗ Something went wrong. Please try again or email me directly.</p>
)}
     
        </form>
      </div>
    </section>



  )
};

// ===============================celeb==================

const BALLOON_COLORS = ["#FF5A5F", "#FFB400", "#00C2A8", "#7F77DD", "#FF7BAC", "#5DCAA5", "#00E5FF"];

function Balloons() {
  const balloons = useRef(
    Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 5 + Math.random() * 3,
      color: BALLOON_COLORS[i % BALLOON_COLORS.length],
      size: 40 + Math.random() * 25,
    }))
  ).current;

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 9998 }}>
      {balloons.map((b) => (
        <div
          key={b.id}
          style={{
            position: "absolute",
            left: `${b.left}%`,
            bottom: -120,
            width: b.size,
            height: b.size * 1.25,
            borderRadius: "50%",
            background: b.color,
            boxShadow: "inset -8px -8px 14px rgba(0,0,0,0.18)",
            animation: `balloonFloat ${b.duration}s ${b.delay}s ease-in infinite`,
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: -22,
              left: "50%",
              width: 1,
              height: 22,
              background: "rgba(0,0,0,0.35)",
              transform: "translateX(-50%)",
            }}
          />
        </div>
      ))}
    </div>
  );
}


// ============================ APP ==============================

const App = () => {
  const [darkmode, setDarkMode] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [celebrate, setCelebrate] = useState(false);




  useEffect(() => {
    setTimeout(() => setAnimate(true), 300);
  }, []);


  return (
    <>
{celebrate && <Balloons />}
      <div className={`w-full min-h-screen flex flex-col items-center p-6 transition-all duration-700 ${darkmode ? "bg-black text-white" : "bg-gray-200 text-black"}`}>
         {/* ----------------------- PORTFOLIO HEADER ---------------------------------- */}
           
{/* ----------------------- PORTFOLIO HEADER ---------------------------------- */}
<div
  className="w-full"
  style={{
    background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    borderRadius: 20,
    padding: "2.5rem 2rem",
    position: "relative",
    overflow: "hidden",
    minHeight: 220,
  }}
>
  <ParticleCanvas />

  <div style={{ position: "relative", zIndex: 2 }}>

    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>

      {/* Avatar */}
      <div style={{ position: "relative", flexShrink: 0, width: 72, height: 72 }}>
        <SpinningRing  />
        <div
          style={{
            width: 72, height: 72, borderRadius: "50%",
            background: "#EEEDFE", border: "2px solid #7F77DD",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, fontWeight: 500, color: "red-700",
            animation: "glowPulse 3s ease-in-out infinite, floatY 4s ease-in-out infinite",
            position: "relative", zIndex: 2,
          }}
        >
          YS
        </div>
      </div>

      {/* Name + meta */}
      <div style={{ flex: 1, minWidth: 180 }}>
        <div style={{ fontSize: 11, color: "#7F77DD", letterSpacing: "0.12em", marginBottom: 6, animation: "fadeIn 0.5s 0.2s ease both",  animationFillMode: "both" }}>
          PERSONAL PORTFOLIO
        </div>
        <h1 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 500, letterSpacing: "-0.04em", color: "#EEEDFE", margin: "0 0 10px", lineHeight: 1, animation: "fadeUp 0.6s 0.3s ease both",  animationFillMode: "both" }}>
          Yuvaraj S
        </h1>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", animation: "fadeIn 0.5s 0.6s ease both",  animationFillMode: "both" }}>
          <span style={{ fontSize: 13, color: "#AFA9EC" }}>📍 Chennai, IN</span>
          <span style={{ fontSize: 13, color: "#AFA9EC" }}>Senior MERN-Stack Developer</span>
          <span style={{ fontSize: 12, color: "#5DCAA5", background: "rgba(93,202,165,0.12)", border: "0.5px solid rgba(93,202,165,0.3)", borderRadius: 100, padding: "3px 12px", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#5DCAA5", display: "inline-block", animation: "pulse 2s ease-in-out infinite" }} />
            Available
          </span>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div style={{ height: 1, background: "rgba(127,119,221,0.2)", margin: "1.4rem 0 1rem", animation: "fadeIn 0.5s 0.7s ease both",  animationFillMode: "both" }} />

    {/* Skill chips */}
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: "1.2rem", animation: "fadeIn 0.5s 0.85s ease both",  animationFillMode: "both" }}>
      {SKILLS.map((s) => (
        <span key={s} style={{ fontSize: 12, color: "#AFA9EC", background: "rgba(127,119,221,0.1)", border: "0.5px solid rgba(127,119,221,0.3)", borderRadius: 100, padding: "4px 14px" }}>
          {s}
        </span>
      ))}
    </div>

    {/* Wave */}
    <div style={{ display: "flex", gap: 4, alignItems: "flex-end", height: 28, animation: "fadeIn 0.5s 1s ease both",  animationFillMode: "both" }}>
      {WAVE_HEIGHTS.map((h, i) => (
        <WaveBar key={i} height={h} delay={i * 0.06} />
      ))}
    </div>

  </div>
</div>
    
            {/* ------------------------------------------------------------------------ */}
        <div className="mt-12 w-full flex flex-col lg:flex-row items-center gap-6">
          <span className={`font-bold text-lg md:text-xl animate-slideIn ${darkmode ? "text-white" : "text-black"
            }`}> Senior MERN-Stack Developer</span>
          <div className="flex flex-wrap justify-center lg:justify-end gap-4 lg:ml-auto">
            <h2 className="cursor-pointer hover:text-red-600 duration-200">Contact</h2>

            <h2 className="cursor-pointer hover:text-red-600 duration-200">Services</h2>
            <h2 className="cursor-pointer hover:text-red-600 duration-200">Work</h2>
            <h2 className="cursor-pointer hover:text-red-600 duration-200">About</h2>
            <h2 className="cursor-pointer hover:text-red-600 duration-200">Blog</h2>
            <button className="bg-red-600 rounded-xl text-white px-4 py-2 hover:bg-red-700 transition animate-bounce">Hire Me</button>
            <button onClick={() => setDarkMode(!darkmode)} className="fixed top-4 z-50 right-4 px-4 py-2 rounded-lg bg-blue-300 text-white hover:bg-black transition-colors"> {darkmode ? "☀️ Light Mode" : "🌙 Dark Mode"}</button>
<button onClick={() => setCelebrate(!celebrate)} className="fixed top-16 right-4 px-4 py-2 rounded-lg bg-blue-300 text-white hover:bg-black transition-colors z-50">
  🎉 LET'S CELEBRATE
</button>
          </div>



        </div>

        {/* ----------------------------------------------------------------------------------------------- */}


        <div className="w-full min-h-screen flex flex-col lg:flex-row mt-20 gap-10">
          <div className="w-full lg:w-1/2 px-4 sm:px-8 lg:px-16 py-6 flex flex-col gap-4">
            <h2 className="text-2xl  text-red-700">AVAILABLE FOR WORK</h2>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl"> Hi, I'm <span className="text-red-700 font-bold">Yuvaraj.S </span></h1>
            <h3 className="text-lg sm:text-xl lg:text-2xl">
              A freelance <span className="text-red-700">MERN-Stack Developer.</span>
              I build and implement digital products that people love to use —
              Fast, clean and accessible to all.
            </h3>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <button className="w-40 h-10 bg-black text-white dark:bg-gray-200 rounded-2xl hover:bg-red-700 transition-all">View my Work</button>
              <button className="w-40 h-10  border-black border-2 hover:bg-red-700 transition-all rounded-2xl">Get In Touch</button>
            </div>

            <div className="w-full flex flex-wrap justify-center gap-8 mt-12">
              <div>
                <h1 className="text-5xl font-bold">34+</h1>

              </div>
              <div>
                <h1 className="text-5xl font-bold">21+</h1>
                <h2>Happy Clients</h2>
              </div>
              <div>
                <h1 className="text-5xl font-bold">5Y</h1>
                <h2>Experiance</h2>
              </div>
            </div>

          </div>



          <div className="w-full lg:w-1/2 flex justify-center px-4">
            <img
              src={myImage}
              alt="Yuvaraj"
              className="w-full max-w-md lg:max-w-lg lg:h-150 md:h-70 sm:h-70 object-cover rounded-2xl shadow-lg"
            />

          </div>


        </div>

        {/* ===========================================  services   ============================================= */}


        <div className="w-full min-h-screen p-4 rounded-2xl border-black  dark:bg-gray-900 dark:bg-black transition-colors shadow-xl flex flex-col">

          <div className="w-full px-4 py-8">
            <h2>WHAT I DO</h2>
            <h1 className="text-5xl font-bold font-stretch-condensed text-red-700">Services</h1>

          </div>


          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            <div className={`p-6 min-h-[320px] rounded-2xl shadow-lg border-transparent hover:border-black hover:shadow-[0_0_30px_rgba(249,115,22,0.25)] transition-all duration-700 ${darkmode ? "bg-black text-white" : "bg-gray-200 text-black"}`}>

              < FaChalkboard size={50} />
              <h1 className="text-2xl md:text-3xl font-bold text-red-700">UI/UX DESIGN</h1>
              <h2>From wireframes to polished Figma prototypes. Intuitive, visually compelling interfaces that convert visitors into users and put usability first.</h2>
            </div>

            <div className={`p-6 min-h-[320px] rounded-2xl shadow-lg border-transparent hover:border-black hover:shadow-[0_0_30px_rgba(249,115,22,0.25)] transition-all duration-700 ${darkmode ? "bg-black text-white" : "bg-red-200 text-black"}`}>
              < FaReact size={50} />
              <h1 className="text-2xl md:text-3xl font-bold text-red-700">FRONTEND & BACKEND</h1>
              <h2>Production-grade code with Tailwind CSS and React.js. Pixel-perfect, fully responsive, SEO-friendly and blazing fast — no bloat, no heavy frameworks.</h2>
            </div>

            <div className={`p-6 min-h-[320px] rounded-2xl shadow-lg border-transparent hover:border-black hover:shadow-[0_0_30px_rgba(249,115,22,0.25)] transition-all duration-700 ${darkmode ? "bg-black text-white" : "bg-gray-200 text-black"}`}>
              < BsBrowserSafari size={50} />
              <h1 className="text-2xl md:text-3xl font-bold text-red-700">DATABASE MANAGEMENT</h1>
              <h2>High-converting pages for SaaS, apps and personal brands. Designed to communicate value instantly and drive action from the first scroll.</h2>
            </div>


          </div>
        </div>
        {/* =======================================    workproj ========================================================= */}
        <div
          className={`w-full min-h-screen rounded-2xl p-4 md:p-8 transition-all duration-700 ${darkmode ? "bg-black text-white" : "bg-red-50 text-black"
            }`}
        >

          <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
            <div>
              <h1 className="text-red-700">PORTFOLIO</h1>
              <h2 className="text-3xl md:text-4xl font-extrabold">
                Selected Work
              </h2>
            </div>

            <button className="flex items-center gap-2 px-5 py-2 rounded-2xl bg-red-200 hover:scale-105 transition duration-300">
              All Projects
              <GoArrowRight size={25} />
            </button>
          </div>


          <div className="flex flex-col lg:flex-row gap-8">


            <div className="w-full lg:w-1/2 rounded-2xl p-4 transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]">

              <div className="overflow-hidden rounded-3xl">
                <img
                  src={jobportal}
                  alt="jobimg"
                  className="w-full h-56 md:h-72 object-cover rounded-3xl hover:scale-105 transition duration-500"
                />
              </div>

              <h1 className="text-red-700 font-semibold text-xl md:text-3xl mt-4">
                JOB PORTAL PLATFORM
              </h1>

              <div className="mt-4 space-y-2 text-sm md:text-base">
                <h1 className="flex items-center gap-2">
                  <VscDebugBreakpointLog size={15} />
                  User Authentication (JWT)
                </h1>

                <h1 className="flex items-center gap-2">
                  <VscDebugBreakpointLog size={15} />
                  Candidate and Recruiter Roles
                </h1>

                <h1 className="flex items-center gap-2">
                  <VscDebugBreakpointLog size={15} />
                  Create / Edit / Delete Job Postings
                </h1>

                <h1 className="flex items-center gap-2">
                  <VscDebugBreakpointLog size={15} />
                  Search and Filter Jobs
                </h1>

                <h1 className="flex items-center gap-2">
                  <VscDebugBreakpointLog size={15} />
                  Admin Dashboard for Job Management
                </h1>

                <h1 className="flex items-center gap-2">
                  <VscDebugBreakpointLog size={15} />
                  React.js, Node.js & Express.js
                </h1>

                <h1 className="flex items-center gap-2">
                  <VscDebugBreakpointLog size={15} />
                  MongoDB & Cloudinary Integration
                </h1>

                <h1 className="flex items-center gap-2">
                  <VscDebugBreakpointLog size={15} />
                  JWT Authentication & Authorization
                </h1>
              </div>

              <div
                className={`w-full p-4 text-sm md:text-lg font-bold mt-5 rounded-2xl text-center transition-all duration-700 ${darkmode
                  ? "bg-gray-900 text-white"
                  : "bg-gray-200 text-black"
                  }`}
              >
                Developed a Full-Stack Job Portal with role-based authentication,
                job management, application tracking, cloud storage integration,
                and REST API architecture.
              </div>
            </div>


            <div className="w-full lg:w-1/2 rounded-2xl p-4 transition-all duration-300 overflow-hidden  hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]">

              <div className="overflow-hidden  rounded-3xl">
                <img
                  src={vendor}
                  alt="vendorimg"
                  className="w-full h-56 md:h-72 object-cover rounded-3xl hover:scale-105 transition duration-500"
                />
              </div>

              <h1 className="text-red-700 font-semibold text-xl md:text-3xl mt-4">
                MULTI-VENDOR E-COMMERCE STORE
              </h1>

              <div className="mt-4 space-y-2 text-sm md:text-base">

                <h1 className="flex items-start gap-2">
                  <VscDebugBreakpointLog size={15} className="mt-1" />
                  <span>
                    <span className="font-bold">FRONTEND:</span> React,
                    Redux Toolkit for cart management, and Tailwind CSS.
                  </span>
                </h1>

                <h1 className="flex items-start gap-2">
                  <VscDebugBreakpointLog size={15} className="mt-1" />
                  <span>
                    <span className="font-bold">BACKEND:</span> Node.js &
                    Express.js with role-based access control for Admin,
                    Seller, and Buyer.
                  </span>
                </h1>

                <h1 className="flex items-start gap-2">
                  <VscDebugBreakpointLog size={15} className="mt-1" />
                  <span>
                    <span className="font-bold">DATABASE:</span> MongoDB for
                    products, orders, and user management.
                  </span>
                </h1>

                <h1 className="flex items-start gap-2">
                  <VscDebugBreakpointLog size={15} className="mt-1" />
                  <span>
                    <span className="font-bold">INTEGRATION:</span> Razorpay
                    payment gateway with webhook handling.
                  </span>
                </h1>

                <h1 className="flex items-start gap-2">
                  <VscDebugBreakpointLog size={15} className="mt-1" />
                  <span>
                    Product listing, order management, and seller dashboards.
                  </span>
                </h1>

                <h1 className="flex items-start gap-2">
                  <VscDebugBreakpointLog size={15} className="mt-1" />
                  <span>
                    Secure authentication and protected routes.
                  </span>
                </h1>
              </div>

              <div
                className={`w-full p-4 text-sm md:text-lg font-bold mt-5 rounded-2xl text-center transition-all duration-700 ${darkmode
                  ? "bg-gray-900 text-white"
                  : "bg-gray-200 text-black"
                  }`}
              >
                A real-world E-Commerce application demonstrating multi-vendor
                architecture, payment gateway integration, order processing,
                and advanced state management.
              </div>
            </div>

          </div>
        </div>



        {/* ====================================== about  ============================================= */}
        <div className="w-full min-h-screen flex flex-col lg:flex-row items-center gap-10 px-4 md:px-8 py-10">


          <div className="w-full lg:w-1/2 flex justify-center items-center overflow-hidden">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 animate-[float_3s_ease-in-out_infinite]">
              <img
                src={Mahabs1}
                alt="Yuvaraj"
                className="w-full h-full object-cover"
              />
            </div>
          </div>


<div
  className="w-full lg:w-1/2 flex flex-col justify-center"
  style={{ animation: "slideRight 1s ease-out" }}
>
<h1
  className="text-red-700 font-semibold tracking-widest"
  style={{ animation: "fadeIn 1s ease-out" }}
>              ABOUT ME
            </h1>

<h2
  className="text-3xl md:text-4xl font-extrabold mt-4"
  style={{ animation: "slideUp 1s ease-out" }}
>              A bit about who I am
            </h2>

<p
  className="mt-4 leading-7 md:leading-8 text-gray-600 text-sm md:text-base"
  style={{ animation: "fadeUp 1.2s ease-out" }}
>              I'm Yuvaraj.S, a freelance designer and MERN-Stack developer based
              in Chennai with 4 years of experience shipping digital products for
              startups, agencies, and scale-ups across South India.

              <br /><br />

              I thrive at the intersection of great design and clean code. I
              believe great interfaces are invisible — they get out of the user's
              way. My work is fast, accessible, and built to last.

              <br /><br />

              When I'm not coding, you'll find me hiking or hunting for good food!
            </p>


<div
  className="mt-8"
  style={{ animation: "fadeUp 1.4s ease-out" }}
>              <h1 className="text-xl md:text-2xl font-bold">
                STACK & TOOLS
              </h1>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">

              <button className="px-4 py-2 bg-red-100 rounded-xl hover:bg-red-200 transition">
                HTML/CSS
              </button>

              <button className="px-4 py-2 bg-red-100 rounded-xl hover:bg-red-200 transition">
                React.js
              </button>

              <button className="px-4 py-2 bg-red-100 rounded-xl hover:bg-red-200 transition">
                Express.js
              </button>

              <button className="px-4 py-2 bg-red-100 rounded-xl hover:bg-red-200 transition">
                Node.js
              </button>

              <button className="px-4 py-2 bg-red-100 rounded-xl hover:bg-red-200 transition">
                MongoDB
              </button>

              <button className="px-4 py-2 bg-red-100 rounded-xl hover:bg-red-200 transition">
                Tailwind CSS
              </button>

              <button className="px-4 py-2 bg-red-100 rounded-xl hover:bg-red-200 transition">
                JavaScript
              </button>

              <button className="px-4 py-2 bg-red-100 rounded-xl hover:bg-red-200 transition">
                Redux
              </button>

              <button className="px-4 py-2 bg-red-100 rounded-xl hover:bg-red-200 transition">
                TypeScript
              </button>

            </div>

          </div>

        </div>
        {/* ==================--------SKILL   ------================================ */}


        <div
          className={`rounded-3xl border border-cyan-500/20 backdrop-blur-xl p-8 shadow-[0_0_60px_rgba(0,200,255,0.15)]
  ${darkmode
              ? "bg-black text-white"
              : "bg-gray-400 text-black"
            }`}
        >
          {/* Header */}
          <div className="mb-10">
            <h2
              className={`text-4xl font-bold ${darkmode ? "text-white" : "text-black"
                }`}
            >
              Technical Expertise
            </h2>

            <p className="text-neutral-400 mt-2">
              Core proficiencies and technical stack breakdown
            </p>
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {skillsData.map((skill, index) => (
              <div
                key={index}
                className="
              group
              relative
              overflow-hidden
              rounded-2xl
              border border-white/10
              bg-white/[0.03]
              p-5
              transition-all
              duration-500
              hover:-translate-y-2
              hover:border-cyan-400/40">





                {/* Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-500"
                  style={{
                    background: `radial-gradient(circle at center, ${skill.color}, transparent 70%)`,
                  }}
                />

                <div className="relative z-10">
                  {/* Top */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl border"
                        style={{
                          color: skill.color,
                          borderColor: `${skill.color}50`,
                          boxShadow: `0 0 20px ${skill.color}30`,
                        }}
                      >
                        {skill.icon}
                      </div>

                      <span className="text-white font-medium text-lg">
                        {skill.name}
                      </span>
                    </div>

                    {/* Percentage Ring */}
                    <div className="relative w-14 h-14">
                      <div
                        className="absolute inset-0 rounded-full animate-spin"
                        style={{
                          border: `2px dashed ${skill.color}`,
                          animationDuration: "6s",
                        }}
                      />

                      <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
                        {skill.percentage}%
                      </div>
                    </div>
                  </div>

                  {/* Progress */}
                  <div className="relative h-3 bg-neutral-900 rounded-full overflow-hidden">
                    <div
                      className="absolute left-0 top-0 h-full rounded-full transition-all duration-[2000ms] ease-out"
                      style={{
                        width: animate
                          ? `${skill.percentage}%`
                          : "0%",
                        background: skill.color,
                        boxShadow: `0 0 20px ${skill.color}`,
                      }}
                    >
                      {/* Moving Shine */}
                      <div
                        className="absolute top-0 right-0 w-20 h-full opacity-60"
                        style={{
                          background:
                            "linear-gradient(to right,transparent,white,transparent)",
                          animation: "shine 2s linear infinite",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-10 text-center">
            <span className="text-neutral-500">
              Always learning.
            </span>

            <span className="text-cyan-400 ml-2 font-semibold">
              Always building.
            </span>
          </div>
        </div>
        <SkillsSection />

        <Contact darkmode={darkmode} />


        {/* ------------------- FOOTER -------------------------------- */}


        <div
          className={`w-full min-h-[100px] mt-10 px-6 py-5 flex flex-col lg:flex-row justify-between items-center gap-6 rounded-2xl transition-all duration-700
  ${darkmode ? "bg-gray-900 text-white" : "bg-gray-200 text-black"}`}
        >
          <div>
            <button className="w-10 h-8 bg-red-700 font-extrabold text-white rounded">
              YS
            </button>
          </div>

          <div className="flex flex-col text-center lg:text-left">
            <span className="font-bold text-red-700">YUVARAJ.S</span>
            <h1>Senior MERN-Stack Developer, Chennai, India.</h1>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <button className="font-semibold hover:text-red-700 transition">
              Contact
            </button>
            <button className="font-semibold hover:text-red-700 transition">
              Service
            </button>
            <button className="font-semibold hover:text-red-700 transition">
              Work
            </button>
            <button className="font-semibold hover:text-red-700 transition">
              About            </button>
          </div>

          <div
            className={`text-center ${darkmode ? "text-gray-300" : "text-gray-700"
              }`}
          >
            Living, Learning & Leveling up one step at a time.
          </div>
        </div>

        <div
          className={`w-full flex flex-col justify-center items-center mt-8 transition-all duration-700
  ${darkmode ? "text-gray-400" : "text-gray-700"}`}
        >
          <h1>© 2024 Yuvaraj S</h1>
          <h2>Built with React & Tailwind CSS</h2>
          <h3>All copyrights reserved @YRS</h3>
        </div>
        {/* =========================================  END   ========================================================= */}
      </div >
    </>
  );
};


export default App; 