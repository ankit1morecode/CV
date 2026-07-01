import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Layers, AlertTriangle, Image as ImageIcon, Plug, Database, Zap, ExternalLink, Github } from "lucide-react";

export type ProjectDetail = {
  name: string;
  tag: string;
  desc: string;
  tech: string[];
  cover?: string;
  role?: string;
  duration?: string;
  architecture?: string;
  challenges?: string[];
  screenshots?: { src: string; alt: string }[];
  apis?: string[];
  database?: string;
  performance?: string[];
  links?: { label: string; href: string; type?: "github" | "live" }[];
};

export function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
}: {
  project: ProjectDetail | null;
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  if (!project) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <p className="text-xs font-medium uppercase tracking-wider text-accent">{project.tag}</p>
          <DialogTitle className="text-2xl">{project.name}</DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">{project.desc}</DialogDescription>
        </DialogHeader>

        <div className="mt-2 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="rounded bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">{t}</span>
          ))}
        </div>

        {project.links && project.links.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm transition-smooth hover:border-primary/40"
              >
                {l.type === "github" ? <Github className="h-3.5 w-3.5" /> : <ExternalLink className="h-3.5 w-3.5" />}
                {l.label}
              </a>
            ))}
          </div>
        )}

        <div className="mt-6 space-y-6">
          {project.architecture && (
            <DetailBlock icon={Layers} title="Architecture">
              <p className="text-sm leading-relaxed text-muted-foreground">{project.architecture}</p>
            </DetailBlock>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <DetailBlock icon={AlertTriangle} title="Challenges">
              <ul className="space-y-2">
                {project.challenges.map((c, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {c}
                  </li>
                ))}
              </ul>
            </DetailBlock>
          )}

          {project.apis && project.apis.length > 0 && (
            <DetailBlock icon={Plug} title="APIs Used">
              <div className="flex flex-wrap gap-1.5">
                {project.apis.map((a) => (
                  <span key={a} className="rounded bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">{a}</span>
                ))}
              </div>
            </DetailBlock>
          )}

          {project.database && (
            <DetailBlock icon={Database} title="Database Design">
              <p className="text-sm leading-relaxed text-muted-foreground whitespace-pre-line">{project.database}</p>
            </DetailBlock>
          )}

          {project.performance && project.performance.length > 0 && (
            <DetailBlock icon={Zap} title="Performance Optimizations">
              <ul className="space-y-2">
                {project.performance.map((p, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </DetailBlock>
          )}

          {project.screenshots && project.screenshots.length > 0 && (
            <DetailBlock icon={ImageIcon} title="Screenshots">
              <div className="grid gap-3 sm:grid-cols-2">
                {project.screenshots.map((s) => (
                  <img
                    key={s.src}
                    src={s.src}
                    alt={s.alt}
                    className="rounded-lg border border-border object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
            </DetailBlock>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function DetailBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center gap-2">
        <div className="rounded-md bg-primary/10 p-1.5 text-primary">
          <Icon className="h-4 w-4" />
        </div>
        <h3 className="text-sm font-semibold uppercase tracking-wider">{title}</h3>
      </div>
      {children}
    </div>
  );
}
