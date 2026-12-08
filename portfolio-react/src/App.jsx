export default function App() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-svh max-w-[1200px] flex-col-reverse items-center
                 justify-center gap-10 px-6 pt-28 pb-12
                 md:flex-row md:justify-between md:px-12 lg:px-16"
    >
      {/* ===== Teks kiri ===== */} 
      <div className="flex flex-col gap-5 text-center md:max-w-[520px] md:items-start md:text-left">
        <p className="text-xl font-medium text-dim md:text-2xl">
          <span className="font-bold text-accent">Hi</span>, My Name is{" "}
          <span className="font-bold text-accent">Fran Dello</span>
        </p>

        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
          Backend Developer
        </h1>

        <p className="mx-auto max-w-[48ch] text-[15px] text-dim md:mx-0">
          Passionate Backend Developer with hands-on experience in .NET Core,
          microservice architecture, and Python.
        </p>

        <div className="flex flex-wrap justify-center gap-3 md:justify-start">
          <a
            href="assets/Fran-Dello-CV.pdf"
            download="Fran Dello_CV.pdf"
            className="inline-flex items-center gap-2 rounded-md border border-accent bg-accent
                       px-5 py-[11px] font-mono text-[15px] font-semibold text-on-accent
                       hover:bg-accent-hover"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"      
              strokeLinecap="round"  
              strokeLinejoin="round"  
            >
              <path d="M12 3v12" />
              <path d="M7 10l5 5 5-5" />
              <path d="M5 21h14" />
            </svg>
            Download CV
          </a>

          <a
            href="#contact"
            className="rounded-md border border-line px-5 py-[11px] font-mono text-[15px]
                       hover:border-accent hover:text-accent"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* ===== Foto kanan ===== */}
      <div className="relative size-[220px] rounded-full border-2 border-line p-2.5 md:size-[280px] lg:size-[340px]">
        <img
          src="assets/pp2.jpg"
          alt="Photo of Fran Dello"
          className="size-full rounded-full object-cover"
        /> 

        <span
          className="absolute -right-2.5 -bottom-0.5 flex items-center gap-1.5 rounded-full
                     border border-line bg-bg-soft px-3 py-1.5 font-mono text-xs shadow-lg"
        >
          <span className="size-[7px] animate-pulse rounded-full bg-accent" />
          Open to Work
        </span>
      </div>
    </section>
  )
}