import { useEffect, useState } from "react";
import { ExternalLink, Trophy, Target, Award, Flame } from "lucide-react";

const HANDLE = "ankit1morecode";

type UserInfo = {
  handle: string;
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
  avatar?: string;
  titlePhoto?: string;
};

type RatingChange = {
  contestId: number;
  contestName: string;
  rank: number;
  newRating: number;
  oldRating: number;
  ratingUpdateTimeSeconds: number;
};

const rankColor = (rank?: string) => {
  if (!rank) return "oklch(0.65 0.02 250)";
  const r = rank.toLowerCase();
  if (r.includes("legendary")) return "oklch(0.55 0.22 25)";
  if (r.includes("international grandmaster")) return "oklch(0.65 0.22 25)";
  if (r.includes("grandmaster")) return "oklch(0.65 0.22 25)";
  if (r.includes("international master")) return "oklch(0.75 0.18 60)";
  if (r.includes("master")) return "oklch(0.70 0.16 200)";
  if (r.includes("candidate master")) return "oklch(0.65 0.22 320)";
  if (r.includes("expert")) return "oklch(0.65 0.18 250)";
  if (r.includes("specialist")) return "oklch(0.70 0.16 200)";
  if (r.includes("pupil")) return "oklch(0.70 0.18 150)";
  if (r.includes("newbie")) return "oklch(0.60 0.04 250)";
  return "oklch(0.65 0.02 250)";
};

export function CodeforcesStats() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [contests, setContests] = useState<RatingChange[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [u, r] = await Promise.all([
          fetch(`https://codeforces.com/api/user.info?handles=${HANDLE}`).then((x) => x.json()).catch(() => null),
          fetch(`https://codeforces.com/api/user.rating?handle=${HANDLE}`).then((x) => x.json()).catch(() => null),
        ]);
        if (!alive) return;
        if (u?.status === "OK" && u.result?.[0]) setUser(u.result[0]);
        if (r?.status === "OK" && Array.isArray(r.result)) setContests(r.result);
        if (!u && !r) setErr("Couldn't reach Codeforces API");
      } catch {
        if (alive) setErr("Network error");
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const color = rankColor(user?.rank);
  const last = contests && contests.length ? contests[contests.length - 1] : null;

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {user?.titlePhoto && (
            <img
              src={user.titlePhoto}
              alt={user.handle}
              className="h-10 w-10 rounded-full border border-border object-cover"
            />
          )}
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-accent">Codeforces · Live</p>
            <h3 className="text-lg font-semibold">
              <span style={{ color }}>{user?.handle || HANDLE}</span>{" "}
              {user?.rank && (
                <span className="text-sm font-normal capitalize" style={{ color }}>
                  · {user.rank}
                </span>
              )}
            </h3>
          </div>
        </div>
        <a
          href={`https://codeforces.com/profile/${HANDLE}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground transition-smooth hover:border-primary hover:text-foreground"
        >
          View profile <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <Stat icon={Target} label="Current Rating" value={user?.rating?.toString() ?? "—"} accent={color} />
        <Stat icon={Trophy} label="Max Rating" value={user?.maxRating?.toString() ?? "—"} sub={user?.maxRank} />
        <Stat icon={Award} label="Contests" value={contests ? contests.length.toString() : "—"} />
        <Stat
          icon={Flame}
          label="Last Contest"
          value={last ? (last.newRating - last.oldRating >= 0 ? `+${last.newRating - last.oldRating}` : `${last.newRating - last.oldRating}`) : "—"}
          sub={last ? `Rank ${last.rank}` : undefined}
        />
      </div>

      {err && <p className="mt-4 text-xs text-destructive">{err}</p>}
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub?: string;
  accent?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-background/50 p-3">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span className="text-xs uppercase tracking-wider">{label}</span>
      </div>
      <p className="mt-1.5 text-xl font-bold" style={accent ? { color: accent } : undefined}>
        {value}
      </p>
      {sub && <p className="mt-0.5 text-xs capitalize text-muted-foreground">{sub}</p>}
    </div>
  );
}
