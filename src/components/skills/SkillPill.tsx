interface SkillPillProps {
  label: string;
}

export default function SkillPill({ label }: SkillPillProps) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-200 transition hover:bg-white/10">
      {label}
    </span>
  );
}