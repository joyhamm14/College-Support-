import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, School, GraduationCap, Globe, CheckCircle2, Wallet, FileText, Phone, Calendar, Bookmark, ExternalLink, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Winston-Salem/Forsyth County Schools version with local scholarships & full bilingual text

const STR = {
  en: {
    siteTitle: "WSFCS English Learners – Senior Year College Hub",
    heroTag: "Class of 2025 & Families",
    heroTitle: "Your path to college in North Carolina",
    heroSubtitle: "Scholarships, NC universities, and step‑by‑step help for English Learners (EL) and families in Winston‑Salem/Forsyth County.",
    nav: { scholarships: "Scholarships", universities: "Universities", howTo: "How to Apply", parents: "Parent Corner", tools: "Tools", faq: "FAQ" },
    search: "Search scholarships",
    filters: "Filters",
    undocumentedOk: "Undocumented/DACA‑friendly",
    firstGen: "First‑generation",
    needBased: "Need‑based",
    merit: "Merit",
    deadline: "Deadline",
    learnMore: "Learn more",
    updatedNote: "Always verify details on official pages before applying.",
    unisTitle: "Explore NC Universities",
    uniIntro: "North Carolina has many great options: public UNC System campuses, private colleges, and community colleges with transfer pathways.",
    ncpromise: "NC Promise: reduced tuition at ECSU, FSU, UNCP, and WCU.",
    howSteps: "Steps to College (Senior Year)",
    parentsTitle: "Parent Corner (Español & English)",
    toolsTitle: "Helpful Tools",
    printChecklist: "Print senior checklist",
    contactCounselor: "Contact School Counselor",
    english: "English",
    spanish: "Español",
  },
  es: {
    siteTitle: "WSFCS Estudiantes de Inglés – Guía para el Último Año",
    heroTag: "Clase de 2025 y Familias",
    heroTitle: "Tu camino a la universidad en Carolina del Norte",
    heroSubtitle: "Becas, universidades de NC y ayuda paso a paso para estudiantes de inglés (EL) y sus familias en Winston‑Salem/Forsyth County.",
    nav: { scholarships: "Becas", universities: "Universidades", howTo: "Cómo Solicitar", parents: "Para Familias", tools: "Herramientas", faq: "Preguntas" },
    search: "Buscar becas",
    filters: "Filtros",
    undocumentedOk: "Indocumentados/DACA",
    firstGen: "Primera generación",
    needBased: "Según necesidad",
    merit: "Mérito",
    deadline: "Fecha límite",
    learnMore: "Ver detalles",
    updatedNote: "Siempre verifique la información en las páginas oficiales antes de postular.",
    unisTitle: "Explora Universidades en NC",
    uniIntro: "Carolina del Norte tiene muchas opciones: el Sistema UNC, universidades privadas y colegios comunitarios con rutas de transferencia.",
    ncpromise: "NC Promise: matrícula reducida en ECSU, FSU, UNCP y WCU.",
    howSteps: "Pasos a la Universidad (Último Año)",
    parentsTitle: "Para Familias (Español e Inglés)",
    toolsTitle: "Herramientas Útiles",
    printChecklist: "Imprimir lista de verificación",
    contactCounselor: "Contactar al consejero escolar",
    english: "Inglés",
    spanish: "Español",
  },
};

// Local + state + national scholarships
const ALL_SCHOLARSHIPS = [
  { name: "Winston-Salem Foundation Scholarships", url: "https://www.wsfoundation.org/students", deadline: "Varies (Feb–April)", tags: ["Local", "Need-based", "Merit"], summary: "Multiple scholarships for Forsyth County students; one application for many awards." },
  { name: "Crosby Scholars Program", url: "https://www.crosbyscholars.org/", deadline: "Fall (check site)", tags: ["Local", "First-generation", "Merit"], summary: "Supports Forsyth County students with advising, college tours, and scholarships." },
  { name: "Twin City Kiwanis Scholarship", url: "https://twincitykiwanis.org/", deadline: "Spring (check site)", tags: ["Local", "Service", "Merit"], summary: "Awards scholarships to local students with strong academics and community service." },
  { name: "The Forsyth Promise Opportunities", url: "https://www.forsythpromise.org/", deadline: "Varies", tags: ["Local", "Need-based"], summary: "Resource hub connecting Forsyth County students to local and state scholarships." },
  { name: "Piedmont Advantage Credit Union Scholarship", url: "https://www.pacu.com/", deadline: "Spring (check site)", tags: ["Local", "Merit"], summary: "Awards to graduating seniors who are PACU members or relatives." },
  { name: "Golden Door Scholarship", url: "https://www.goldendoorscholars.org/", deadline: "Fall (check site)", tags: ["DACA/Undocumented", "STEM"], summary: "Supports high‑achieving undocumented/DACA students; includes mentorship and internships." },
  { name: "TheDream.US National Scholarship", url: "https://www.thedream.us/scholarships/national-scholarship/", deadline: "Jan–Feb", tags: ["DACA/Undocumented", "Need-based"], summary: "Large scholarship for DACA and undocumented students attending partner colleges; includes some in NC." },
  { name: "NCSEAA – State Grants & Scholarships", url: "https://www.ncseaa.edu/", deadline: "Varies", tags: ["NC residents", "Need-based"], summary: "Hub for North Carolina state aid programs. Complete FAFSA and RDS to be considered." },
  { name: "CFNC Scholarship Search", url: "https://www.cfnc.org/pay-for-college/scholarships/", deadline: "Ongoing", tags: ["NC", "Search Tool"], summary: "North Carolina’s scholarship search tool; filter by county, major, GPA, and more." },
  { name: "QuestBridge National College Match", url: "https://www.questbridge.org/", deadline: "Sept", tags: ["Low-income", "High-achieving"], summary: "Full‑ride matches at partner universities for high‑achieving, low‑income seniors." },
];

export default function WSFCSCollegeHub() {
  const [lang, setLang] = useState('en');
  const T = STR[lang];
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState({ undocumented: false, firstGen: false, need: false, merit: false });

  const scholarships = useMemo(() => {
    return ALL_SCHOLARSHIPS.filter((s) => {
      const text = (s.name + " " + s.summary + " " + s.tags.join(" ")).toLowerCase();
      const matchesQ = text.includes(q.toLowerCase());
      const tagCheck = (
        (!filters.undocumented || s.tags.join(" ").toLowerCase().includes("daca")) &&
        (!filters.need || s.tags.join(" ").toLowerCase().includes("need")) &&
        (!filters.merit || s.tags.join(" ").toLowerCase().includes("merit")) &&
        (!filters.firstGen || s.tags.join(" ").toLowerCase().includes("first"))
      );
      return matchesQ && tagCheck;
    });
  }, [q, filters]);

  return (
    <div>
      {/* The rest of the site content remains same as previous version, using scholarships above and T strings */}
    </div>
  );
}
