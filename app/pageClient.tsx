"use client";
import React from "react";
import { Github, Linkedin, Mail, Phone, MapPin, GraduationCap, Briefcase, Globe } from "lucide-react";
import { motion } from "framer-motion";
import Card3D from "./components/Card3D";

const profile = {
  name: "Caique Matias dos Santos Galdino",
  role: "Engenheiro de Software",
  age: 25,
  location: "Osasco, SP",
  phone: "+55 11 94867-0474",
  email: "caiquemgaldino@gmail.com",
  linkedin: "https://www.linkedin.com/in/caiquemaa/",
  github: "https://github.com/CaMatias",
  summary:
    "Técnico de TI com experiência em suporte (Windows, Linux, macOS), servidores, redes, backup e recuperação. Graduado em ADS e cursando MBA em Engenharia de Software. Conhecimentos em C#, ASP.NET MVC, SQL Server e metodologias ágeis.",
  skills: {
    linguagens: ["C#", "Java", "HTML", "CSS", "C"],
    frameworks: ["ASP.NET MVC", "Spring"],
    bancos: ["SQL", "SQL Server"],
    metodologias: ["Agile", "Scrum", "DevOps", "Kanban"],
    modelagem: ["UML", "BPMN"],
    ferramentas: ["Git", "Jira"],
    soft: [
      "Proatividade",
      "Comunicação",
      "Trabalho em equipe",
      "Resolução de problemas",
      "Liderança",
      "Organização",
      "Gestão de tempo",
    ],
  },
  education: [
    {
      title: "Pós-Graduação: Engenharia de Software (em andamento)",
      org: "Universidade Paulista - UNIP",
      period: "2024 — 2025 (previsto)",
      details:
        "Projetos de análise de requisitos e modelagem (UML, BPMN): Calculadora de Notas, Consumo de Energia, Salário, IMC e Simples Nacional.",
    },
    {
      title: "Graduação: Análise e Desenvolvimento de Sistemas",
      org: "Universidade Paulista - UNIP",
      period: "Concluído em 2020",
      details: "Projeto: Controle de Acesso (C).",
    },
  ],
  courses: [
    "DevOps & Agile Culture - FIAP",
    "Linux Fundamentos - FIAP",
    "User Experience - FIAP",
    "Experiência do Usuário - IBM",
    "Linguagem de Programação C# - Fundação Bradesco",
    "Linguagem de Programação Java - Fundação Bradesco",
  ],
  experience: [
    {
      role: "Técnico de TI",
      company: "Universidade Paulista - UNIP",
      period: "2021 — Presente",
      bullets: [
        "Suporte técnico a usuários (Windows, Linux, macOS)",
        "Gerenciamento de servidores e redes",
        "Implementação e monitoramento de backups",
        "Instalação e manutenção de softwares e hardwares",
        "Documentação e treinamentos",
      ],
    },
    {
      role: "Monitor de Informática",
      company: "Universidade Paulista - UNIP",
      period: "2018 — 2020",
      bullets: [
        "Suporte técnico e organização de laboratórios",
        "Configuração de recursos audiovisuais",
        "Controle de acesso e reservas",
      ],
    },
    {
      role: "Jovem Aprendiz",
      company: "Universidade Paulista - UNIP",
      period: "2016 — 2018",
      bullets: [
        "Auxílio em suporte técnico, organização e manutenção de laboratórios",
        "Instalação de softwares básicos",
        "Organização de materiais didáticos",
      ],
    },
  ],
  languages: [
    { name: "Inglês", level: "Básico" },
    { name: "Espanhol", level: "Básico" },
  ],
};

function Section({ title, icon: Icon, children }: any) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        {Icon && <Icon className="h-5 w-5 text-zinc-400" />}
        <h2 className="text-lg font-semibold text-zinc-100">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Badge({ children }: any) {
  return (
    <span className="rounded-full border border-zinc-800 px-3 py-1 text-xs text-zinc-300">
      {children}
    </span>
  );
}

function TimelineItem({ role, company, period, bullets }: any) {
  return (
    <div className="grid gap-2 rounded-xl border border-zinc-900 bg-zinc-950/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-zinc-100 font-medium">{role}</p>
        <span className="text-xs text-zinc-400">{period}</span>
      </div>
      <p className="text-sm text-zinc-400">{company}</p>
      <ul className="list-disc pl-5 text-sm text-zinc-300 space-y-1">
        {bullets.map((b: string, i: number) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </div>
  );
}

function IconButton({ href, label, Icon }: any) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-900 active:scale-[0.98]"
    >
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </a>
  );
}

export default function PageClient() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black text-zinc-200 antialiased">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <header className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-2xl font-semibold text-zinc-100"
            >
              {profile.name}
            </motion.h1>
            <p className="text-zinc-400">{profile.role} · {profile.location}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <IconButton href={`mailto:${profile.email}`} label="Email" Icon={Mail} />
            <IconButton href={`tel:${profile.phone.replace(/[^\\d+]/g, "")}`} label="Telefone" Icon={Phone} />
            <IconButton href={profile.linkedin} label="LinkedIn" Icon={Linkedin} />
            <IconButton href={profile.github} label="GitHub" Icon={Github} />
          </div>
        </header>

        <Card3D className="mb-10">
          <div className="grid gap-6 md:grid-cols-[1fr,380px]">
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-zinc-100">Sobre</h2>
              <p className="text-zinc-300 leading-relaxed">{profile.summary}</p>
              <div className="flex flex-wrap gap-2">
                {profile.skills.linguagens.map((s: string) => (<Badge key={s}>{s}</Badge>))}
                {profile.skills.frameworks.map((s: string) => (<Badge key={s}>{s}</Badge>))}
                {profile.skills.bancos.map((s: string) => (<Badge key={s}>{s}</Badge>))}
              </div>
            </div>
            <div className="grid content-start gap-4">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-3">
                  <p className="text-zinc-400">Idade</p>
                  <p className="text-zinc-100 font-medium">{profile.age} anos</p>
                </div>
                <div className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-3">
                  <p className="text-zinc-400">Localização</p>
                  <p className="text-zinc-100 font-medium flex items-center gap-2"><MapPin className="h-4 w-4" /> {profile.location}</p>
                </div>
                <div className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-3">
                  <p className="text-zinc-400">Website</p>
                  <p className="text-zinc-100 font-medium flex items-center gap-2"><Globe className="h-4 w-4" /> Em breve</p>
                </div>
                <div className="rounded-xl border border-zinc-900 bg-zinc-950/40 p-3">
                  <p className="text-zinc-400">Disponibilidade</p>
                  <p className="text-zinc-100 font-medium">Aberto a propostas</p>
                </div>
              </div>
            </div>
          </div>
        </Card3D>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Section title="Experiência" icon={Briefcase}>
              <div className="space-y-4">
                {profile.experience.map((exp: any, i: number) => (<TimelineItem key={i} {...exp} />))}
              </div>
            </Section>
          </div>

          <div className="space-y-6">
            <Section title="Formação" icon={GraduationCap}>
              <div className="space-y-4">
                {profile.education.map((ed: any, i: number) => (
                  <div key={i} className="grid gap-1 rounded-xl border border-zinc-900 bg-zinc-950/40 p-4">
                    <p className="text-zinc-100 font-medium">{ed.title}</p>
                    <p className="text-sm text-zinc-300">{ed.org}</p>
                    <p className="text-xs text-zinc-400">{ed.period}</p>
                    <p className="text-sm text-zinc-300">{ed.details}</p>
                  </div>
                ))}
              </div>
            </Section>

            <Section title="Cursos" icon={GraduationCap}>
              <div className="flex flex-wrap gap-2">
                {profile.courses.map((c: string) => (<Badge key={c}>{c}</Badge>))}
              </div>
            </Section>

            <Section title="Idiomas">
              <div className="flex flex-wrap gap-2">
                {profile.languages.map((l: any) => (<Badge key={l.name}>{`${l.name} · ${l.level}`}</Badge>))}
              </div>
            </Section>
          </div>
        </div>

        <footer className="mt-12 border-t border-zinc-900 pt-6 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {profile.name}. Portfólio minimalista em React (cinza & preto). 3D hover cards.</p>
        </footer>
      </div>
    </div>
  );
}
