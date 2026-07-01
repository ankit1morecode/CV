const skills = [
  { name: "C++", slug: "cplusplus", color: "00599C" },
  { name: "C", slug: "c", color: "A8B9CC" },
  { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  { name: "Node.js", slug: "nodedotjs", color: "5FA04E" },
  { name: "Express", slug: "express", color: "FFFFFF" },
  { name: "MongoDB", slug: "mongodb", color: "47A248" },
  { name: "HTML5", slug: "html5", color: "E34F26" },
  { name: "CSS3", slug: "css", color: "1572B6" },
  { name: "Git", slug: "git", color: "F05032" },
  { name: "GitHub", slug: "github", color: "FFFFFF" },
  { name: "VS Code", slug: "vscodium", color: "2F80ED" },
  { name: "Postman", slug: "postman", color: "FF6C37" },
  { name: "JWT", slug: "jsonwebtokens", color: "FFFFFF" },
  { name: "LeetCode", slug: "leetcode", color: "FFA116" },
];

function SkillCard({ s }: { s: (typeof skills)[number] }) {
  return (
    <div className="flex h-24 w-32 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-card/80 px-4 shadow-card backdrop-blur transition-smooth hover:scale-110 hover:border-primary">
      <img
        src={`https://cdn.simpleicons.org/${s.slug}/${s.color}`}
        alt={s.name}
        width={36}
        height={36}
        loading="lazy"
        className="h-9 w-9"
      />
      <span className="text-xs font-medium text-foreground/80">{s.name}</span>
    </div>
  );
}

export function SkillsRing() {
  // duplicate list so the loop is seamless
  const loop = [...skills, ...skills];
  return (
    <div className="relative w-full overflow-hidden py-4">
      <div className="skills-marquee flex w-max gap-5">
        {loop.map((s, i) => (
          <SkillCard key={`${s.name}-${i}`} s={s} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
