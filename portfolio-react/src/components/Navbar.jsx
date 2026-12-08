export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 md:px-12 lg:px-16">
        <a href="#home" className="flex items-center gap-2 text-lg font-semibold tracking-[0.12em] text-accent">
          <span className="size-4 rounded-full bg-linear-135 from-accent to-fg" />
          Fran Dello
        </a>

        {/* Link: disembunyikan di mobile (hidden), tampil mulai 760px (md:flex) */}
        <nav className="hidden gap-9 md:flex">
          <a href="#about" className="text-xs uppercase tracking-widest text-dim hover:text-fg">About</a>
          <a href="#projects" className="text-xs uppercase tracking-widest text-dim hover:text-fg">Projects</a>
          <a href="#skills" className="text-xs uppercase tracking-widest text-dim hover:text-fg">Skills</a>
          <a href="#contact" className="text-xs uppercase tracking-widest text-dim hover:text-fg">Contact</a>
        </nav>

        {/* Hamburger: hanya tampil di mobile. Belum bisa diklik, kita hidupkan di Langkah 7 */}
        <button className="flex size-8 flex-col justify-center gap-[5px] md:hidden" aria-label="Open menu">
          <span className="h-0.5 w-full bg-fg" />
          <span className="h-0.5 w-full bg-fg" />
          <span className="h-0.5 w-full bg-fg" />
        </button>
      </div>
    </header>
  )
}