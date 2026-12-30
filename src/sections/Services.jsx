const skills = [
  ['Backend Engineering', 'PHP, Laravel, Symfony, Zend Framework 2, Laminas, Python, REST APIs, SOAP, Webhooks, MVC'],
  ['Frontend Engineering', 'React.js, JavaScript, TypeScript, HTML5, CSS3'],
  ['Mobile Engineering', 'React Native, Expo, Flutter, Dart, Redux Toolkit, RTK Query'],
  ['Database Engineering', 'MySQL, PostgreSQL, Oracle, SQLite, SQL, Database Migrations'],
  ['Cloud and Development Tools', 'Docker, Docker Compose, Linux, Git, Composer, npm, Postman, Jira'],
  ['Artificial Intelligence · Academic', 'Python, Machine Learning, Deep Learning, NLP, Computer Vision, Scikit-learn, CNN, Transformers'],
  ['Enterprise Integrations', 'RoutiGo, Microsoft Graph, Office 365, Odoo, Dolibarr, Revolut'],
];
export const Services = () => <section id="skills" className="py-24 lg:py-32"><div className="container mx-auto px-6"><div className="mb-10 space-y-4"><span className="inline-flex rounded-full glass px-4 py-2 text-sm text-primary">Skills</span><h2 className="text-3xl font-bold md:text-5xl">A multidisciplinary toolkit.</h2><p className="max-w-2xl text-muted-foreground">Professional work centers on enterprise backend, web, mobile and integration engineering. AI skills reflect academic study and experimentation; the technologies below span both professional and academic experience.</p></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{skills.map(([title, list]) => <article key={title} className="rounded-2xl border border-border bg-card p-6"><h3 className="font-semibold text-lg">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{list}</p></article>)}</div></div></section>;
