export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <img
        src="assets/pp2.jpg"
        alt="Foto Fran Dello"
        className="size-40 rounded-full object-cover border-2 border-line"
      />

      <video
        src="assets/sobatporto.mp4"
        className="w-80 rounded-xl border border-line"
        autoPlay muted loop playsInline
      />

      <a
        href="assets/Fran-Dello-CV.pdf"
        download="Fran Dello_CV.pdf"
        className="bg-accent text-on-accent font-semibold px-5 py-3 rounded-md hover:bg-accent-hover"
      >
        Download CV
      </a>
    </div>
  )
}