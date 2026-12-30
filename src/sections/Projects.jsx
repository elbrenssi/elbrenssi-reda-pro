import { useState } from 'react';
import { ArrowDownRight, Layers3 } from 'lucide-react';
import { professional, academic } from '@/data/projects';

const filters = ['All', 'Backend', 'Full Stack', 'Mobile', 'AI', 'Cloud', 'Freelance'];
const fields = [['Business problem', 'problem'], ['Solution', 'solution'], ['Technical responsibilities', 'responsibilities'], ['Core functionalities', 'features'], ['Technical architecture', 'architecture'], ['Engineering challenges', 'challenges']];

function ProjectCard({ project }) {
  return <article className="rounded-3xl border border-border bg-card overflow-hidden">
    <div className="p-6 md:p-8">
      <div className="flex items-start justify-between gap-4">
        <div><p className="text-xs font-semibold uppercase tracking-wider text-primary">{project.category}</p><h3 className="mt-3 text-xl md:text-2xl font-semibold">{project.title}</h3></div>
        <Layers3 className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
      </div>
      <p className="mt-4 text-muted-foreground leading-relaxed">{project.overview}</p>
      <p className="mt-4 text-sm font-medium text-primary">{project.status}</p>
      <p className="mt-3 text-sm text-muted-foreground">{project.tech}</p>
    </div>
    <details className="group border-t border-border">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-6 py-4 font-medium hover:text-primary md:px-8">Explore case study <ArrowDownRight className="h-4 w-4 transition-transform group-open:rotate-45" aria-hidden="true" /></summary>
      <div className="grid gap-6 px-6 pb-8 md:px-8">
        {fields.map(([label, key]) => <div key={key}><h4 className="text-sm font-semibold">{label}</h4><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project[key]}</p></div>)}
        <div><h4 className="text-sm font-semibold">Technologies</h4><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{project.tech}</p></div>
        {project.note && <p className="text-sm leading-relaxed text-muted-foreground italic">{project.note}</p>}
        {project.confidential && <p className="text-sm leading-relaxed text-muted-foreground italic">Source code and internal application interfaces are not publicly available due to client confidentiality.</p>}
      </div>
    </details>
  </article>;
}

export const Projects = () => {
  const [filter, setFilter] = useState('All');
  const matches = (project) => filter === 'All' || project.filters.includes(filter);
  const groups = [{ title: 'Professional & freelance work', description: 'Enterprise systems, integrations and client platforms.', projects: professional.filter(matches) }, { title: 'Academic & experimental engineering', description: 'Academic work and research concepts, presented separately from client projects.', projects: academic.filter(matches) }];
  return <section id="projects" className="py-24 lg:py-32"><div className="container mx-auto px-6">
    <div className="mb-8 space-y-4"><span className="inline-flex rounded-full glass px-4 py-2 text-sm text-primary">Selected work</span><h2 className="text-3xl font-bold md:text-5xl">Engineering across systems and disciplines.</h2><p className="max-w-2xl text-muted-foreground leading-relaxed">Explore the business context, architecture and technical challenges behind each project.</p></div>
    <div className="flex flex-wrap gap-2 mb-12" aria-label="Filter projects">{filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`rounded-full border px-4 py-2 text-sm transition ${filter === item ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary'}`}>{item}</button>)}</div>
    {groups.map(group => group.projects.length > 0 && <div key={group.title} className="mb-16 last:mb-0"><h3 className="text-2xl font-semibold">{group.title}</h3><p className="mt-2 mb-6 text-muted-foreground">{group.description}</p><div className="grid gap-6 lg:grid-cols-2 items-start">{group.projects.map(project => <ProjectCard key={project.title} project={project} />)}</div></div>)}
  </div></section>;
};
