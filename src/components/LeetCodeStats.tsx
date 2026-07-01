import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Trophy, Target, Flame, Award, Loader2 } from "lucide-react";

const USERNAME = "Ankit1morecode";
const API = "https://alfa-leetcode-api.onrender.com";

type Solved = {
  solvedProblem: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalSubmissionNum?: { difficulty: string; count: number; submissions: number }[];
};

type Contest = {
  contestAttend: number;
  contestRating: number;
  contestGlobalRanking: number;
  totalParticipants: number;
  contestTopPercentage: number;
  contestBadges: { name: string } | null;
};

type Calendar = {
  submissionCalendar: string; // JSON string: { "unix": count }
  activeYears?: number[];
  streak?: number;
  totalActiveDays?: number;
};

type Profile = {
  ranking?: number;
  reputation?: number;
  gitHub?: string;
  twitter?: string;
  linkedIN?: string;
  about?: string;
  name?: string;
  birthday?: string;
  avatar?: string;
  country?: string;
  school?: string;
  company?: string;
};

export function LeetCodeStats() {
  const [solved, setSolved] = useState<Solved | null>(null);
  const [contest, setContest] = useState<Contest | null>(null);
  const [calendar, setCalendar] = useState<Calendar | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [s, c, cal, p] = await Promise.all([
          fetch(`${API}/${USERNAME}/solved`).then((r) => r.json()).catch(() => null),
          fetch(`${API}/${USERNAME}/contest`).then((r) => r.json()).catch(() => null),
          fetch(`${API}/${USERNAME}/calendar`).then((r) => r.json()).catch(() => null),
          fetch(`${API}/${USERNAME}`).then((r) => r.json()).catch(() => null),
        ]);
        if (!alive) return;
        if (s) setSolved(s);
        if (c) setContest(c);
        if (cal) setCalendar(cal);
        if (p) setProfile(p);
        if (!s && !c && !cal) setErr("Couldn't reach LeetCode API");
      } catch (e) {
        if (alive) setErr("Network error");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="space-y-5">
      {/* Top stats row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatBox
          icon={Target}
          label="Total Solved"
          value={solved ? solved.solvedProblem.toString() : loading ? "…" : "—"}
          sub={solved ? `E ${solved.easySolved} · M ${solved.mediumSolved} · H ${solved.hardSolved}` : undefined}
        />
        <StatBox
          icon={Trophy}
          label="Contest Rating"
          value={contest?.contestRating ? Math.round(contest.contestRating).toString() : loading ? "…" : "—"}
          sub={contest ? `${contest.contestAttend} contests` : undefined}
        />
        <StatBox
          icon={Award}
          label="Top"
          value={contest?.contestTopPercentage ? `${contest.contestTopPercentage.toFixed(2)}%` : loading ? "…" : "—"}
          sub={contest ? `Global #${contest.contestGlobalRanking.toLocaleString()}` : undefined}
        />
        <StatBox
          icon={Flame}
          label="Active Days"
          value={calendar?.totalActiveDays ? calendar.totalActiveDays.toString() : loading ? "…" : "—"}
          sub={calendar?.streak ? `${calendar.streak} day streak` : undefined}
        />
      </div>

      {/* Main card with heatmap + profile */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {profile?.avatar && (
              <img
                src={profile.avatar}
                alt={profile.name || USERNAME}
                className="h-10 w-10 rounded-full border border-border object-cover"
              />
            )}
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-accent">LeetCode · Live</p>
              <h3 className="text-lg font-semibold">
                {profile?.name || USERNAME}{" "}
                <span className="text-sm font-normal text-muted-foreground">@{USERNAME}</span>
              </h3>
            </div>
          </div>
          <a
            href={`https://leetcode.com/u/${USERNAME}/`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground transition-smooth hover:border-primary hover:text-foreground"
          >
            View profile <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Difficulty bars */}
        <div className="grid gap-3 sm:grid-cols-3">
          <DiffBar label="Easy" solved={solved?.easySolved ?? 0} color="oklch(0.78 0.16 160)" max={900} />
          <DiffBar label="Medium" solved={solved?.mediumSolved ?? 0} color="oklch(0.70 0.16 200)" max={1900} />
          <DiffBar label="Hard" solved={solved?.hardSolved ?? 0} color="oklch(0.70 0.20 25)" max={850} />
        </div>

        {/* Heatmap */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Submissions — last 12 months
            </p>
            {loading && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
          </div>
          <Heatmap raw={calendar?.submissionCalendar} />
        </div>

        {/* Badges */}
        <div className="mt-6 flex flex-wrap gap-2">
          {profile?.ranking && <Badge>Global Rank #{profile.ranking.toLocaleString()}</Badge>}
          {contest?.contestBadges?.name && <Badge>{contest.contestBadges.name}</Badge>}
          
          <Badge>CP31 Solver</Badge>
        </div>

        {err && (
          <p className="mt-4 text-xs text-destructive">
            {err}. Showing whatever loaded successfully.
          </p>
        )}
      </div>
    </div>
  );
}

function StatBox({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-card">
      <div className="flex items-center gap-2 text-muted-foreground">
        <Icon className="h-4 w-4" />
        <span className="text-xs uppercase tracking-wider">{label}</span>
      </div>
      <p className="mt-2 text-2xl font-bold text-foreground">{value}</p>
      {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
    </div>
  );
}

function DiffBar({
  label,
  solved,
  color,
  max,
}: {
  label: string;
  solved: number;
  color: string;
  max: number;
}) {
  const pct = Math.min(100, (solved / max) * 100);
  return (
    <div className="rounded-xl border border-border bg-background/50 p-3">
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-semibold text-foreground">{solved || "—"}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground">
      {children}
    </span>
  );
}

/** Submission heatmap — last 53 weeks, GitHub-style. */
function Heatmap({ raw }: { raw?: string }) {
  const cells = useMemo(() => {
    const map: Record<string, number> = {};
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Record<string, number>;
        for (const [k, v] of Object.entries(parsed)) {
          const day = new Date(Number(k) * 1000).toISOString().slice(0, 10);
          map[day] = (map[day] || 0) + Number(v);
        }
      } catch {
        /* ignore */
      }
    }

    // Build 53 weeks ending today (Saturday-aligned)
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    const endDow = today.getUTCDay(); // 0..6
    const end = new Date(today);
    end.setUTCDate(end.getUTCDate() + (6 - endDow)); // align to Saturday
    const weeks: { date: string; count: number }[][] = [];
    for (let w = 52; w >= 0; w--) {
      const week: { date: string; count: number }[] = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date(end);
        date.setUTCDate(end.getUTCDate() - w * 7 - (6 - d));
        const key = date.toISOString().slice(0, 10);
        week.push({ date: key, count: map[key] || 0 });
      }
      weeks.push(week);
    }
    return weeks;
  }, [raw]);

  const max = Math.max(1, ...cells.flat().map((c) => c.count));
  const colorFor = (c: number) => {
    if (!c) return "var(--secondary)";
    const t = Math.min(1, c / Math.max(4, max * 0.6));
    // green-ish ramp using oklch
    const l = 0.45 + t * 0.25;
    const ch = 0.12 + t * 0.08;
    return `oklch(${l} ${ch} 150)`;
  };

  return (
    <div className="overflow-x-auto">
      <div className="inline-flex gap-[3px]">
        {cells.map((week, i) => (
          <div key={i} className="flex flex-col gap-[3px]">
            {week.map((d) => (
              <div
                key={d.date}
                title={`${d.date}: ${d.count} submission${d.count === 1 ? "" : "s"}`}
                className="h-[11px] w-[11px] rounded-[2px]"
                style={{ background: colorFor(d.count) }}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
        <span>Less</span>
        {[0, 1, 3, 6, 10].map((n) => (
          <div
            key={n}
            className="h-[10px] w-[10px] rounded-[2px]"
            style={{ background: colorFor(n) }}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
