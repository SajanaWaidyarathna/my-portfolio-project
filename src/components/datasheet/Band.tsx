import { profile } from "@/data/profile";

export default function Band() {
  return (
    <header>
      <div className="bg-band text-band-ink">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-8 gap-y-3 px-5 py-6 md:px-8 md:py-8">
          <h1 className="-mb-[0.2em] overflow-hidden pb-[0.2em] text-4xl leading-none font-extrabold tracking-tight sm:text-5xl lg:text-7xl">
            <span className="block animate-enter-name">{profile.name}</span>
          </h1>
          <p className="animate-enter-fade text-sm leading-relaxed [--d:300ms] sm:text-right">
            {profile.role}
          </p>
        </div>
      </div>
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left animate-enter-draw bg-band-line [--d:200ms]"
        />
        <nav
          aria-label="Sections"
          className="mx-auto flex max-w-6xl animate-enter-fade flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 pt-2.5 pb-3 text-sm [--d:400ms] md:px-8"
        >
          <span className="text-mute">Updated {profile.updated}</span>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            <li>
              <a href="#projects" className="hover:underline">
                Projects
              </a>
            </li>
            <li>
              <a href="#experience" className="hover:underline">
                Experience
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:underline">
                Contact
              </a>
            </li>
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="font-semibold text-accent underline decoration-2 hover:no-underline"
              >
                Email Sajana
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
