import React from "react";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="bg-slate-900 text-white min-h-screen font-sans">
      
      {/* HERO */}
      <section className="text-center py-20">
        <motion.h1 
          initial={{opacity:0,y:-20}} 
          animate={{opacity:1,y:0}} 
          className="text-4xl font-bold text-sky-400"
        >
          Maddi Karthikeya
        </motion.h1>
        <p className="mt-3 text-lg">
          AI/ML Engineer | Python Developer | NLP Enthusiast | Problem Solver
        </p>
      </section>

      {/* ABOUT */}
      <section className="max-w-4xl mx-auto px-6 py-10">
        <h2 className="text-2xl text-sky-400 font-semibold">About Me</h2>
        <p className="mt-4 text-gray-300">
          I am a passionate AI/ML student with strong interest in building intelligent systems using NLP and Machine Learning. 
          I have built projects like Resume Screening System and enjoy solving DSA problems.
        </p>
      </section>

      {/* SKILLS */}
      <section className="max-w-4xl mx-auto px-6 py-10">
        <h2 className="text-2xl text-sky-400 font-semibold">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {["Python","Machine Learning","Deep Learning","Java","MySQL","NLP","Git","Streamlit"].map(skill => (
            <div 
              key={skill} 
              className="bg-slate-800 p-3 rounded-xl text-center hover:bg-sky-500 hover:text-black transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-4xl mx-auto px-6 py-10">
        <h2 className="text-2xl text-sky-400 font-semibold">Projects</h2>

        <div className="grid md:grid-cols-2 gap-6 mt-6">

          {/* Project 1 */}
          <div className="bg-slate-800 p-5 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-semibold">Resume Screening System</h3>
            <p className="text-gray-400 mt-2">
              Built using NLP, TF-IDF and Cosine Similarity to match resumes with job descriptions.
            </p>

            <a 
              href="https://github.com/karthikeya26-dev/resume-screener.git" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block mt-3 text-sky-400 hover:underline"
            >
              🔗 View Code
            </a>
          </div>

          {/* Project 2 */}
          <div className="bg-slate-800 p-5 rounded-2xl shadow-lg hover:scale-105 transition">
            <h3 className="text-xl font-semibold">Sudoku Solver</h3>
            <p className="text-gray-400 mt-2">
              Backtracking algorithm to solve Sudoku efficiently.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="text-center py-10">
        <h2 className="text-2xl text-sky-400 font-semibold">Contact</h2>

        <p className="mt-3 text-gray-300">
          Email: 
          <a 
            href="mailto:karthikeyamaddi78@gmail.com" 
            className="text-sky-400 ml-1 hover:underline"
          >
            karthikeyamaddi78@gmail.com
          </a>
        </p>

        <p className="mt-2">
          GitHub: 
          <a 
            href="https://github.com/karthikeya26-dev" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sky-400 ml-1 hover:underline"
          >
            View Profile
          </a>
        </p>

        <p className="mt-2">
          LinkedIn: 
          <a 
            href="https://www.linkedin.com/in/maddi-karthikeya-120606313/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sky-400 ml-1 hover:underline"
          >
            View Profile
          </a>
        </p>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © 2026 Maddi Karthikeya
      </footer>

    </div>
  );
}