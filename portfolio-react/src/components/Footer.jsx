export default function Footer() {
  const year = new Date().getFullYear()   // tahun otomatis, tidak perlu diganti manual tiap tahun

  return (
    <footer className="border-t border-line px-6 py-6 text-center font-mono text-xs text-dim">
      © {year} Fran Dello. Built with React, Vite &amp; Tailwind CSS.
    </footer>
  )
}