"use client";

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-transparent blur-3xl opacity-20" />
      <div className="relative z-10 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
          About Me
        </h2>
        <p className="text-gray-400 mt-4 leading-relaxed max-w-3xl mx-auto">
          Iam Safeek Ahamed, a UI/UX designer and web developer focused on crafting clean, high-performing digital products.

Iam currently pursuing a dual degree in Computer Science and Data Science, combining strong technical understanding with user-centered design thinking.

My work centers on creating intuitive, scalable solutions—bridging design and development to deliver experiences that are both visually refined and functionally effective.


          <br /><br />
         In addition, I design automation systems and workflows using tools like n8n, helping streamline processes, reduce manual effort, and improve overall efficiency.

I collaborate with startups and individuals to transform ideas into polished, real-world products. 
        </p>
      </div>
    </section>
  );
}