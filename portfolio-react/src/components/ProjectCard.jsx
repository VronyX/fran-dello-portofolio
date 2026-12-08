export default function ProjectCard({ project }) {
  const { media } = project   // destructuring: ambil project.media ke variabel "media"

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-bg-soft transition hover:border-accent-dim">
      {/* Gambar / video */}
      <div className="relative aspect-video bg-linear-135 from-[#1a1d24] to-bg">
        {media.type === "video" ? (
          <video src={media.src} aria-label={media.alt}
                 className="size-full object-contain" autoPlay muted loop playsInline />
        ) : (
          <img src={media.src} alt={media.alt}
               // logo kecil diberi padding supaya tidak melar & pecah
               className={`size-full object-contain ${media.logo ? "px-[18%] py-[14%]" : ""}`} />
        )}

        <span className={`absolute top-3 right-3 rounded-full border bg-bg/75 px-3 py-1 font-mono text-[11px]
                          ${project.live ? "border-accent-dim text-accent" : "border-line"}`}>
          {project.status}
        </span>
      </div>

      {/* Teks */}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-dim">{project.meta}</span>
        <h3 className="text-lg font-bold leading-tight">{project.title}</h3>
        <p className="text-[13.5px] text-dim">{project.description}</p>

        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded border border-line px-2 py-[3px] font-mono text-[11px] text-dim">
              {tag}
            </li>
          ))}
        </ul>

        {/* links bersifat opsional → "?." mencegah error kalau project tidak punya links */}
        {project.links?.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
             className="mt-auto pt-2 font-mono text-xs text-accent hover:opacity-75">
            {link.label} →
          </a>
        ))}
      </div>
    </article>
  )
}