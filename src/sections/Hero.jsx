import { ArrowRight } from 'lucide-react';

export const Hero = () => <section className="relative min-h-screen flex items-center overflow-hidden">
  <div className="absolute inset-0"><img src={`${import.meta.env.BASE_URL}hero-bg.jpg`} alt="" className="w-full h-full object-cover opacity-40" /><div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" /></div>
  <div className="container relative z-10 mx-auto px-6 pt-36 pb-20"><div className="grid items-center gap-12 lg:grid-cols-2">
    <div className="space-y-7"><span className="inline-flex rounded-full glass px-4 py-2 text-sm text-primary">Software Engineer | Full Stack & Mobile Developer</span>
      <div><p className="mb-4 text-lg font-medium text-primary">Reda ELBRENSSI</p><h1 className="text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">Engineering software for <span className="text-primary glow-text">complex work.</span></h1></div>
      <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">I build enterprise applications, backend systems and cross-platform mobile experiences, connecting business processes with reliable technology.</p>
      <div className="flex flex-wrap gap-4"><a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-medium text-primary-foreground hover:bg-primary/90">Explore my work <ArrowRight className="h-5 w-5" /></a><a href="#contact" className="inline-flex items-center rounded-full border border-border px-7 py-4 font-medium hover:border-primary">Get in touch</a></div>
      <p className="text-sm text-muted-foreground">Backend Engineering · Enterprise Software · Mobile · Systems Integration · AI</p>
    </div>
    <div className="relative mx-auto w-full max-w-md"><div className="absolute inset-0 rounded-3xl bg-primary/20 blur-2xl" /><div className="relative glass rounded-3xl p-2 glow-border"><img src={`${import.meta.env.BASE_URL}profile-photo.png`} alt="Reda ELBRENSSI" className="w-full aspect-[4/5] object-cover rounded-2xl" /><div className="absolute -bottom-4 left-4 glass rounded-xl px-5 py-3"><span className="text-2xl font-bold text-primary">3+</span><span className="ml-2 text-sm">years of professional experience</span></div></div></div>
  </div></div>
</section>;
