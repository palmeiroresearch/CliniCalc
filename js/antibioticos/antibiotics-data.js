// ============================================
// CLINICALC — GUÍA ANTIBIÓTICA
// Base de datos: 20 patologías infecciosas
// Fuentes: Sanford Guide 2024 · IDSA · ATS · ESCMID
// ============================================

const ANTIBIOTIC_DATA_CORE = [

// ════════════════════════════════════════════
// RESPIRATORIO
// ════════════════════════════════════════════
{
  id: 'nac',
  name: 'Neumonía Adquirida en la Comunidad (NAC)',
  aliases: ['neumonia', 'bronconeumonia', 'neumonia bacteriana', 'neumonia comunitaria', 'pulmonía', 'nac', 'cap', 'pulmon', 'respiratorio', 'pneumonia', 'neumococo'],
  category: 'Respiratorio',
  icon: '🫁',
  subtypes: [
    {
      id: 'nac-leve',
      name: 'Leve — Ambulatoria (CURB-65: 0-1, PSI I-II)',
      context: 'Sin criterios de hospitalización. Sin comorbilidades significativas.',
      treatment: {
        firstLine: [
          {
            "drug": "Amoxicilina",
            "dose": "1 g c/8 h",
            "route": "VO",
            "duration": "Según estabilidad clínica",
            "note": "ATS/IDSA 2019, adultos ambulatorios sin comorbilidades relevantes ni riesgo de MRSA o Pseudomonas. Ajustar según función renal y protocolo local."
          },
          {
            "drug": "Doxiciclina",
            "dose": "100 mg c/12 h",
            "route": "VO",
            "duration": "Según estabilidad clínica",
            "note": "Opción alternativa en la misma población. Valorar contraindicaciones individuales."
          }
        ],
        secondLine: [
          {
            "drug": "Azitromicina",
            "dose": "500 mg el día 1; luego 250 mg/día",
            "route": "VO",
            "duration": "Según estabilidad clínica",
            "note": "Monoterapia solo si la resistencia neumocócica local a macrólidos es inferior al 25% (ATS/IDSA 2019)."
          }
        ],
        notes: "ATS 2025 sugiere considerar menos de 5 días, con un mínimo de 3, en pacientes ambulatorios que alcanzan estabilidad clínica. Individualiza si hay complicaciones, factores de riesgo o seguimiento limitado. Comorbilidades o riesgo de patógenos resistentes requieren otra evaluación del esquema.",
        source: "ATS/IDSA NAC 2019, selección y dosis · ATS NAC 2025, duración"
      }
    },
    {
      id: "nac-moderada",
      name: "Hospitalizada · NAC no grave",
      context: "Requiere hospitalización. Sin criterios de UCI.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + azitromicina",
            dose: "Ceftriaxona 1–2 g cada 24 h + azitromicina 500 mg cada 24 h",
            route: "IV",
            duration: "Según estabilidad clínica",
            note: "Ejemplo si no hay riesgo de MRSA ni Pseudomonas."
          },
          {
            drug: "Ampicilina/sulbactam + azitromicina",
            dose: "Ampicilina/sulbactam 1,5–3 g cada 6 h + azitromicina 500 mg cada 24 h",
            route: "IV",
            duration: "Según estabilidad clínica",
            note: "Ajustar si corresponde por función renal y protocolo local."
          }
        ],
        secondLine: [
          {
            drug: "Levofloxacino",
            dose: "750 mg cada 24 h",
            route: "IV/VO",
            duration: "Según estabilidad clínica",
            note: "Opción en NAC no grave cuando procede y no se usa la combinación. Revisar interacciones, QT, contraindicaciones y función renal."
          }
        ],
        allergyAlternatives: [],
        notes: "ATS 2025 sugiere un curso menor de 5 días, mínimo 3, en hospitalizados no graves que alcanzan estabilidad, si el caso lo permite. Ajusta según patógeno, complicaciones y seguimiento.",
        source: "ATS/IDSA 2019, selección y dosis · ATS 2025, duración"
      }
    },
    {
      id: "nac-grave",
      name: "NAC grave · valorar cuidados intensivos",
      context: "Requiere UCI. Hipoxemia severa, shock o fallo multiorgánico.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + azitromicina",
            dose: "Ceftriaxona 1–2 g cada 24 h + azitromicina 500 mg cada 24 h",
            route: "IV",
            duration: "Al menos 5 días, individualizar",
            note: "Ejemplo si no hay riesgo de MRSA ni Pseudomonas."
          },
          {
            drug: "Ceftriaxona + levofloxacino",
            dose: "Ceftriaxona 1–2 g cada 24 h + levofloxacino 750 mg cada 24 h",
            route: "IV",
            duration: "Al menos 5 días, individualizar",
            note: "Alternativa de combinación para NAC grave. Revisa QT, interacciones y función renal."
          }
        ],
        secondLine: [
          {
            drug: "Piperacilina/tazobactam · sustituye al betalactámico si requiere cobertura de Pseudomonas",
            dose: "4,5 g cada 6 h",
            route: "IV",
            duration: "Ajustar a cultivos y evolución",
            note: "Mantén la cobertura de atípicos indicada. Amplía por factores de riesgo validados localmente, no por la etiqueta de NAC grave sola."
          },
          {
            drug: "Linezolid · adición si requiere cobertura de MRSA",
            dose: "600 mg cada 12 h",
            route: "IV/VO",
            duration: "Ajustar a cultivos",
            note: "Alternativa a vancomicina; revisar interacciones y hemograma."
          }
        ],
        allergyAlternatives: [],
        notes: "Valora gravedad por criterios ATS/IDSA. Obtén muestras en NAC grave. Usa factores locales y cultivos para decidir y retirar coberturas adicionales. ATS 2025 recomienda 5 días o más en NAC grave.",
        source: "ATS/IDSA 2019, selección y dosis · ATS 2025, duración"
      }
    }
  ]
},

{
  id: 'hap',
  name: 'Neumonía Intrahospitalaria (HAP)',
  aliases: ['hap', 'nosocomial', 'hospitalaria', 'neumonia hospital', 'intrahospitalaria'],
  category: 'Respiratorio',
  icon: '🏥',
  subtypes: [
    {
      id: "hap-sin-mdr",
      name: "Sin factores de riesgo de resistencia identificados",
      context: "Neumonía adquirida en el hospital fuera del contexto de ventilación. Valora antibióticos IV previos, riesgo de mortalidad y antibiograma.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina/tazobactam",
            dose: "4,5 g cada 6 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          },
          {
            drug: "Cefepima",
            dose: "2 g cada 8 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          }
        ],
        secondLine: [],
        allergyAlternatives: [
          {
            drug: "Aztreonam",
            dose: "2 g cada 8 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Si se usa por alergia grave, verifica actividad local y añade cobertura para S. aureus según riesgo; aztreonam no la aporta.",
            allergyTo: "Betalactámicos, según tipo de reacción"
          }
        ],
        notes: "Añade un segundo antipseudomónico de otra clase o cobertura anti-MRSA solo si lo justifican los factores de riesgo, la gravedad y la resistencia local. Evita aminoglucósidos si existen alternativas apropiadas. Obtén muestras y desescala por microbiología.",
        source: "ATS/IDSA HAP/VAP 2016, tablas 3–4 · Consenso ASHP/IDSA 2020, vancomicina",
        firstLineTitle: "Opciones de base antipseudomónica · elegir según antibiograma"
      }
    },
    {
      id: "hap-con-mdr",
      name: "Con riesgo de resistencia o gravedad elevada",
      context: "Neumonía adquirida en el hospital fuera del contexto de ventilación. Valora antibióticos IV previos, riesgo de mortalidad y antibiograma.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina/tazobactam",
            dose: "4,5 g cada 6 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          },
          {
            drug: "Cefepima",
            dose: "2 g cada 8 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          },
          {
            drug: "Meropenem",
            dose: "1 g cada 8 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Seleccionar según susceptibilidad y exposición previa. Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          }
        ],
        secondLine: [
          {
            drug: "Levofloxacino",
            dose: "750 mg cada 24 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Como segundo antipseudomónico de otra clase cuando esté indicado y el antibiograma lo apoye. Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          },
          {
            drug: "Vancomicina",
            dose: "15–20 mg/kg de peso real cada 8–12 h como referencia inicial con función renal conservada",
            route: "IV",
            duration: "Reevaluar con microbiología",
            note: "Opción si está indicada cobertura anti-MRSA. Individualizar y monitorizar AUC según protocolo."
          },
          {
            drug: "Linezolid",
            dose: "600 mg cada 12 h",
            route: "IV/VO",
            duration: "Reevaluar con microbiología",
            note: "Opción si está indicada cobertura anti-MRSA. Valorar interacciones y hemograma."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Aztreonam",
            dose: "2 g cada 8 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Si se usa por alergia grave, verifica actividad local y añade cobertura para S. aureus según riesgo; aztreonam no la aporta.",
            allergyTo: "Betalactámicos, según tipo de reacción"
          }
        ],
        notes: "Añade un segundo antipseudomónico de otra clase o cobertura anti-MRSA solo si lo justifican los factores de riesgo, la gravedad y la resistencia local. Evita aminoglucósidos si existen alternativas apropiadas. Obtén muestras y desescala por microbiología.",
        source: "ATS/IDSA HAP/VAP 2016, tablas 3–4 · Consenso ASHP/IDSA 2020, vancomicina",
        firstLineTitle: "Opciones de base antipseudomónica · elegir según antibiograma"
      }
    }
  ]
},

{
  id: 'vap',
  name: 'Neumonía Asociada al Ventilador (VAP/NAVM)',
  aliases: ['vap', 'navm', 'ventilador', 'entubado', 'vm', 'neumonía ventilador'],
  category: 'Respiratorio',
  icon: '🫁',
  subtypes: [
    {
      id: "vap-early",
      name: "Sin factores de riesgo de resistencia identificados",
      context: "Neumonía asociada a ventilación. Valora el riesgo individual y el antibiograma de la UCI.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina/tazobactam",
            dose: "4,5 g cada 6 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          },
          {
            drug: "Cefepima",
            dose: "2 g cada 8 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          }
        ],
        secondLine: [],
        allergyAlternatives: [
          {
            drug: "Aztreonam",
            dose: "2 g cada 8 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Si se usa por alergia grave, verifica actividad local y añade cobertura para S. aureus según riesgo; aztreonam no la aporta.",
            allergyTo: "Betalactámicos, según tipo de reacción"
          }
        ],
        notes: "Inicio temprano o tardío por sí solo no establece la cobertura. Añade un segundo antipseudomónico de otra clase o cobertura anti-MRSA solo si lo justifican los factores de riesgo, la gravedad y la resistencia local. Evita aminoglucósidos si existen alternativas apropiadas. Obtén muestras y desescala por microbiología.",
        source: "ATS/IDSA HAP/VAP 2016, tablas 3–4 · Consenso ASHP/IDSA 2020, vancomicina",
        firstLineTitle: "Opciones de base antipseudomónica · elegir según antibiograma"
      }
    },
    {
      id: "vap-late",
      name: "Con riesgo de resistencia o gravedad elevada",
      context: "Neumonía asociada a ventilación. Valora el riesgo individual y el antibiograma de la UCI.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina/tazobactam",
            dose: "4,5 g cada 6 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          },
          {
            drug: "Cefepima",
            dose: "2 g cada 8 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          },
          {
            drug: "Meropenem",
            dose: "1 g cada 8 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Seleccionar según susceptibilidad y exposición previa. Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          }
        ],
        secondLine: [
          {
            drug: "Levofloxacino",
            dose: "750 mg cada 24 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Como segundo antipseudomónico de otra clase cuando esté indicado y el antibiograma lo apoye. Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          },
          {
            drug: "Vancomicina",
            dose: "15–20 mg/kg de peso real cada 8–12 h como referencia inicial con función renal conservada",
            route: "IV",
            duration: "Reevaluar con microbiología",
            note: "Opción si está indicada cobertura anti-MRSA. Individualizar y monitorizar AUC según protocolo."
          },
          {
            drug: "Linezolid",
            dose: "600 mg cada 12 h",
            route: "IV/VO",
            duration: "Reevaluar con microbiología",
            note: "Opción si está indicada cobertura anti-MRSA. Valorar interacciones y hemograma."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Aztreonam",
            dose: "2 g cada 8 h",
            route: "IV",
            duration: "7 días en general, según evolución",
            note: "Si se usa por alergia grave, verifica actividad local y añade cobertura para S. aureus según riesgo; aztreonam no la aporta.",
            allergyTo: "Betalactámicos, según tipo de reacción"
          }
        ],
        notes: "Inicio temprano o tardío por sí solo no establece la cobertura. Añade un segundo antipseudomónico de otra clase o cobertura anti-MRSA solo si lo justifican los factores de riesgo, la gravedad y la resistencia local. Evita aminoglucósidos si existen alternativas apropiadas. Obtén muestras y desescala por microbiología. Para A. baumannii resistente a carbapenémicos confirmado, consulta la guía IDSA de resistencia: la opción preferida se basa en sulbactam-durlobactam combinado con un carbapenémico; la rifampicina no se recomienda.",
        source: "ATS/IDSA HAP/VAP 2016, tablas 3–4 · Consenso ASHP/IDSA 2020, vancomicina · IDSA resistencia gramnegativa 2024, sección CRAB",
        firstLineTitle: "Opciones de base antipseudomónica · elegir según antibiograma"
      }
    }
  ]
},

{
  id: 'epoc-infecciosa',
  name: 'EPOC Exacerbada — Etiología Infecciosa',
  aliases: ['epoc', 'copd', 'exacerbacion', 'bronquitis cronica', 'enfisema', 'agudizacion epoc'],
  category: 'Respiratorio',
  icon: '🫁',
  subtypes: [
    {
      id: "epoc-leve",
      name: "Ambulatoria · exacerbación con indicación de antibiótico",
      context: "Aumento de disnea, expectoración y purulencia. Sin criterios de hospitalización.",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina",
            dose: "500 mg cada 8 h",
            route: "VO",
            duration: "5 días",
            note: "Opción si el protocolo y los cultivos previos la respaldan."
          },
          {
            drug: "Doxiciclina",
            dose: "200 mg el día 1; luego 100 mg cada 24 h",
            route: "VO",
            duration: "5 días totales",
            note: "Alternativa según antecedentes y contraindicaciones."
          },
          {
            drug: "Claritromicina",
            dose: "500 mg cada 12 h",
            route: "VO",
            duration: "5 días",
            note: "Valorar interacciones y QT."
          }
        ],
        secondLine: [
          {
            drug: "Amoxicilina/clavulanato",
            dose: "500/125 mg cada 8 h",
            route: "VO",
            duration: "5 días",
            note: "Opción si hay mayor riesgo de fracaso, según susceptibilidad."
          }
        ],
        allergyAlternatives: [],
        notes: "GOLD 2027 indica antibióticos en situaciones seleccionadas, entre ellas aumento de purulencia con otros síntomas compatibles. Elige según resistencias y antecedentes. Distingue neumonía. La duración habitual cuando está indicado es de 5 días; individualiza según la pauta y evolución.",
        source: "GOLD 2027, capítulo 4 · NICE NG114, tabla 1"
      }
    },
    {
      id: "epoc-grave",
      name: "Hospitalizada · exacerbación grave",
      context: "Insuficiencia respiratoria, acidosis respiratoria, necesidad de VM. Riesgo Pseudomonas.",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina/clavulanato",
            dose: "1 g/200 mg cada 8 h",
            route: "IV",
            duration: "Revisar a las 48 h; habitualmente 5 días totales",
            note: "Elegir según susceptibilidad y situación clínica."
          },
          {
            drug: "Piperacilina/tazobactam",
            dose: "4,5 g cada 8 h; ajustar para infecciones graves según protocolo",
            route: "IV",
            duration: "Revisar a las 48 h y ajustar a cultivos",
            note: "Dosis de referencia en adultos; ajustar según función renal."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "GOLD 2027 recomienda tomar cultivos ante exacerbaciones frecuentes, obstrucción grave o ventilación mecánica. La necesidad de cobertura antipseudomónica depende del aislamiento previo y el riesgo individual; no se selecciona solo por FEV1.",
        source: "GOLD 2027, capítulo 4 · NICE NG114, tabla 1",
        firstLineTitle: "Opciones IV si la gravedad o la tolerancia oral lo requieren"
      }
    }
  ]
},

{
  id: 'influenza',
  name: 'Influenza (Gripe) — Tratamiento Antiviral',
  aliases: ['gripe', 'influenza', 'flu', 'influenza a', 'influenza b', 'h1n1', 'oseltamivir'],
  category: 'Respiratorio',
  icon: '🦠',
  subtypes: [
    {
      id: "influenza-leve",
      name: "Sin comorbilidades — Ambulatoria (<48h síntomas)",
      context: "Adulto sano sin factores de riesgo. Mayor beneficio si inicio <48h desde síntomas.",
      treatment: {
        firstLine: [
          {
            drug: "Oseltamivir",
            dose: "75 mg c/12h",
            route: "VO",
            duration: "5 días",
            note: "Ajustar oseltamivir por función renal. En ambulatorios sin factores de riesgo, considerar si se puede iniciar dentro de 48 horas."
          },
          {
            drug: "Baloxavir",
            dose: "40 mg si pesa 20 a menos de 80 kg; 80 mg si pesa 80 kg o más",
            route: "VO",
            duration: "Dosis única",
            note: "Para influenza no complicada dentro de 48 horas. CDC no lo recomienda en embarazo, lactancia ni como monoterapia en inmunodepresión grave."
          }
        ],
        secondLine: [
          {
            drug: "Zanamivir",
            dose: "10 mg c/12h inhalado",
            route: "Inhalada",
            duration: "5 días",
            note: "Contraindicado en asma/EPOC (broncoespasmo)"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Baloxavir",
            allergyTo: "Oseltamivir",
            dose: "40 mg si pesa 20 a menos de 80 kg; 80 mg si pesa 80 kg o más",
            route: "VO",
            duration: "Dosis única",
            note: "Para influenza no complicada dentro de 48 horas. CDC no lo recomienda en embarazo, lactancia ni como monoterapia en inmunodepresión grave."
          }
        ],
        notes: "Tratamiento empírico justificado en temporada epidémica sin esperar confirmación. Inicio tardío (>48h) puede beneficiar si enfermedad grave o progresiva.",
        source: "CDC · Influenza Antiviral Medications: Summary for Clinicians, tabla 2"
      }
    },
    {
      id: "influenza-grave",
      name: "Alto riesgo / Grave — Hospitalizada (UCI)",
      context: ">65 años, embarazo, inmunodepresión, obesidad mórbida, enfermedad crónica, hipoxia.",
      treatment: {
        firstLine: [
          {
            drug: "Oseltamivir",
            dose: "75 mg cada 12 h",
            route: "VO o vía enteral",
            duration: "5 días como pauta habitual; individualizar si enfermedad grave prolongada",
            note: "Iniciar cuanto antes en hospitalizados. La obesidad o la ventilación mecánica por sí solas no justifican duplicar la dosis. Dosis de referencia en adultos; ajustar por función renal y protocolo local."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Considerar duración mayor si persiste enfermedad grave o replicación prolongada, con evaluación clínica y virológica. Peramivir IV, baloxavir y zanamivir inhalado no se recomiendan de rutina en hospitalizados. Valora y trata coinfección bacteriana cuando esté indicada.",
        source: "CDC · Influenza Antiviral Medications: Summary for Clinicians, tratamiento hospitalario"
      }
    }
  ]
},

// ════════════════════════════════════════════
// URINARIO
// ════════════════════════════════════════════
{
  id: 'cistitis',
  name: 'ITU no Complicada — Cistitis',
  aliases: ['cistitis', 'itu', 'itu baja', 'infeccion urinaria', 'orina', 'urinaria', 'disuria', 'urocultivo'],
  category: 'Urinario',
  icon: '🔬',
  subtypes: [
    {
      id: "cistitis-mujer",
      name: "Mujer no embarazada",
      context: "Disuria, frecuencia, urgencia. Sin fiebre, sin flanco dolor. Sin embarazo.",
      treatment: {
        firstLine: [
          {
            drug: "Fosfomicina trometamol",
            dose: "3 g",
            route: "VO",
            duration: "Dosis única",
            note: "Primera elección OMS/IDSA por bajo impacto en microbiota y resistencias"
          },
          {
            drug: "Nitrofurantoína monohidrato/macrocristales",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "5 días",
            note: "Confirmar formulación, función renal y ausencia de signos de infección sistémica."
          }
        ],
        secondLine: [
          {
            drug: "TMP/SMX",
            dose: "160/800 mg c/12h",
            route: "VO",
            duration: "3 días",
            note: "Solo si resistencia local <20%. En España: resistencia E. coli ~20-25%, usar con precaución"
          },
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "500/125 mg c/8h",
            route: "VO",
            duration: "7 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Ciprofloxacino",
            allergyTo: "Todos los anteriores",
            dose: "250 mg c/12h",
            route: "VO",
            duration: "3 días",
            note: "⚠️ No como primera línea (OMS). Resistencias crecientes. Reservar para pielonefritis."
          }
        ],
        notes: "Para cistitis localizada. Evita nitrofurantoína o fosfomicina oral en pielonefritis. Selecciona según epidemiología y antecedentes; las fluoroquinolonas no son primera línea de rutina.",
        source: "EAU 2026 · Infecciones urológicas, cistitis"
      }
    },
    {
      id: "cistitis-embarazo",
      name: "Embarazada (bacteriuria asintomática o cistitis)",
      context: "Tratar SIEMPRE, incluso bacteriuria asintomática. Riesgo de pielonefritis y parto prematuro.",
      treatment: {
        firstLine: [
          {
            drug: "Fosfomicina trometamol",
            dose: "3 g",
            route: "VO",
            duration: "Dosis única",
            note: "Mayor seguridad en embarazo. Categoría B FDA."
          },
          {
            drug: "Nitrofurantoína",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "5–7 días",
            note: "Para infección baja. Evitar si hay déficit de G6PD; verifica restricciones cerca del parto según ficha técnica."
          }
        ],
        secondLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "500/125 mg c/8h",
            route: "VO",
            duration: "7 días",
            note: "Si susceptibilidad confirmada"
          },
          {
            drug: "Cefalexina",
            dose: "500 mg c/6h",
            route: "VO",
            duration: "7 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Cefalexina",
            allergyTo: "Penicilinas (alergia leve)",
            dose: "500 mg c/6h",
            route: "VO",
            duration: "7 días"
          }
        ],
        notes: "En embarazo, selecciona por urocultivo y ajusta al antibiograma. Nitrofurantoína y fosfomicina oral son opciones de tracto bajo. Si sospechas pielonefritis, aplica la vía obstétrica de evaluación y tratamiento. Tras cistitis, puede considerarse cultivo de control 1–2 semanas después.",
        source: "ACOG 2023 · Urinary Tract Infections in Pregnant Individuals"
      }
    }
  ]
},

{
  id: 'pielonefritis',
  name: 'Pielonefritis Aguda',
  aliases: ['pielonefritis', 'riñon', 'pna', 'itu alta', 'flanco', 'cvam', 'fiebre orina'],
  category: 'Urinario',
  icon: '🔬',
  subtypes: [
    {
      id: "pielonefritis-ambulatoria",
      name: "Ambulatoria — Leve-Moderada",
      context: "Fiebre, dolor lumbar, náuseas. Sin sepsis. Candidata a tratamiento oral.",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino",
            dose: "500–750 mg cada 12 h",
            route: "VO",
            duration: "7 días",
            note: "EAU: solo si la resistencia local a fluoroquinolonas es <10% y el paciente es apto para manejo oral."
          },
          {
            drug: "Levofloxacino",
            dose: "750 mg/día",
            route: "VO",
            duration: "5 días",
            note: "Pauta de 750 mg/día durante 5 días de guías norteamericanas; confirmar susceptibilidad esperada y función renal."
          }
        ],
        secondLine: [
          {
            drug: "TMP/SMX",
            dose: "160/800 mg c/12h",
            route: "VO",
            duration: "14 días",
            note: "Si sensible en antibiograma"
          },
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "875/125 mg c/12h",
            route: "VO",
            duration: "10-14 días",
            note: "Menor eficacia que FQ; solo si sensible"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Cefpodoxima proxetilo",
            allergyTo: "Fluoroquinolonas",
            dose: "200 mg c/12h",
            route: "VO",
            duration: "10 días"
          }
        ],
        notes: "Obtén urocultivo, evalúa obstrucción y reevaluación temprana si no mejora. Ajusta al cultivo. Embarazo, sepsis o intolerancia oral requieren evaluación específica.",
        source: "EAU 2026, pielonefritis · IDSA ITU complicada 2025"
      }
    },
    {
      id: 'pielonefritis-hospitalizada',
      name: 'Hospitalizada — Grave o con sepsis',
      context: 'Sepsis, vómitos incoercibles, insuficiencia renal, embarazo, inmunosupresión, anomalía urológica.',
      treatment: {
        approach: [
          "Distingue infección con sepsis o shock de infección sin sepsis. Obtén urocultivo y, ante sepsis, hemocultivos cuanto antes, idealmente antes del antibiótico sin retrasar su inicio.",
          "Revisa los cultivos previos, antibióticos recientes, alergias, embarazo, función renal e interacciones. En sepsis utiliza el antibiograma local si es reciente y pertinente a ese paciente.",
          "Entre las clases que IDSA considera para sepsis de foco urinario están las cefalosporinas de tercera o cuarta generación, piperacilina-tazobactam, carbapenémicos y fluoroquinolonas. La selección depende de la gravedad, el riesgo individual y la susceptibilidad esperada.",
          "Busca obstrucción o dispositivos que requieran control del foco. Ajusta y estrecha el tratamiento al identificar el microorganismo. Ante sospecha de BLEE o carbapenemasa, individualiza según antecedentes y consulta la guía de resistencia."
        ],
        notes: "Si la ITU complicada mejora con terapia eficaz, IDSA 2025 sugiere 5–7 días con una fluoroquinolona o 7 días con otro antibiótico, desde el primer día de terapia eficaz. Individualiza en sepsis grave, absceso, obstrucción, prostatitis, inmunosupresión, enfermedad renal o catéter, escenarios poco representados en los estudios.",
        source: "IDSA ITU complicada 2025 · EAU Infecciones urológicas 2026 · IDSA resistencia gramnegativa 2024 · EAU Infecciones urológicas 2026, tabla 6",
        firstLineTitle: "Pautas parenterales de referencia",
        firstLine: [
          {drug: "Ceftriaxona",dose: "2 g cada 24 h",route: "IV",duration: "Según foco, evolución y cultivos",note: "Opción si el riesgo de resistencia y el antibiograma permiten usarla. No cubre Pseudomonas."},
          {drug: "Piperacilina/tazobactam",dose: "4,5 g cada 8 h; 4,5 g cada 6 h en infusión prolongada en el esquema de dosis altas EAU",route: "IV",duration: "Según foco, evolución y cultivos",note: "Elegir según gravedad y susceptibilidad esperada. No es la opción preferida si se confirma BLEE. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."},
          {drug: "Meropenem",dose: "1 g cada 8 h",route: "IV",duration: "Según foco, evolución y cultivos",note: "Opción en enfermedad crítica o alto riesgo de BLEE según antecedentes y protocolo. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."}
        ]
      }
    }
  ]
},

{
  id: 'itu-complicada',
  name: 'ITU Complicada / CAUTI',
  aliases: ['itu complicada', 'cauti', 'sonda vesical', 'foley', 'cateter urinario', 'itu hombre', 'uropatia'],
  category: 'Urinario',
  icon: '🔬',
  subtypes: [
    {
      id: 'itu-complicada-sin-sonda',
      name: 'ITU Complicada — Sin sonda (hombre, anatómica, litiasis)',
      context: 'Hombre, embarazo, anomalía urológica, litiasis, inmunosupresión, diabetes.',
      treatment: {
        approach: [
          "Valora si la infección se limita a la vejiga o hay síntomas sistémicos, pielonefritis o sepsis. Considera por separado embarazo y sospecha de prostatitis.",
          "Para el tratamiento empírico, comprueba cultivos previos, exposición a antibióticos, alergias y función renal. En sepsis, integra el antibiograma local cuando sea pertinente.",
          "Si hay obstrucción, evalúa control del foco. Cambia a tratamiento dirigido al recibir el cultivo y considera pasar a vía oral si mejora y hay una opción eficaz."
        ],
        notes: "Si la ITU complicada mejora con terapia eficaz, IDSA 2025 sugiere 5–7 días con una fluoroquinolona o 7 días con otro antibiótico, desde el primer día de terapia eficaz. Individualiza en sepsis grave, absceso, obstrucción, prostatitis, inmunosupresión, enfermedad renal o catéter, escenarios poco representados en los estudios.",
        source: "IDSA ITU complicada 2025 · EAU Infecciones urológicas 2026 · IDSA resistencia gramnegativa 2024 · EAU Infecciones urológicas 2026, tabla 6",
        firstLineTitle: "Pautas de referencia para pielonefritis o ITU sistémica",
        firstLine: [
          {drug: "Ceftriaxona",dose: "2 g cada 24 h",route: "IV",duration: "Según foco, evolución y cultivos",note: "Opción si el riesgo de resistencia y el antibiograma permiten usarla. No cubre Pseudomonas."},
          {drug: "Piperacilina/tazobactam",dose: "4,5 g cada 8 h; 4,5 g cada 6 h en infusión prolongada en el esquema de dosis altas EAU",route: "IV",duration: "Según foco, evolución y cultivos",note: "Elegir según gravedad y susceptibilidad esperada. No es la opción preferida si se confirma BLEE. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."},
          {drug: "Meropenem",dose: "1 g cada 8 h",route: "IV",duration: "Según foco, evolución y cultivos",note: "Opción en enfermedad crítica o alto riesgo de BLEE según antecedentes y protocolo. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."},
          {drug: "Ciprofloxacino · opción oral para pielonefritis ambulatoria",dose: "500–750 mg cada 12 h",route: "VO",duration: "7 días",note: "EAU 2026. Solo en pacientes seleccionados, estables y aptos para manejo oral, con resistencia local a fluoroquinolonas inferior al 10% y sin contraindicaciones. Ajustar por función renal."}
        ]
      }
    },
    {
      id: 'itu-cauti',
      name: 'CAUTI — Asociada a Catéter Urinario',
      context: 'Infección sintomática con catéter urinario actual o retirado en las últimas 48 horas.',
      treatment: {
        approach: [
          "Confirma síntomas compatibles con infección. La bacteriuria, la piuria o el aspecto de la orina por sí solos no establecen una infección que requiera antibióticos.",
          "Retira la sonda si ya no se necesita. Si lleva más de dos semanas y sigue indicada, cámbiala y toma el urocultivo de la sonda nueva antes de los antimicrobianos si es posible.",
          "Elige tratamiento según gravedad, cultivos previos y resistencia local. Si hay sepsis o sospecha de obstrucción, prioriza el tratamiento y el control del foco."
        ],
        notes: "Individualiza la duración según evolución, control del foco y patógeno. Los estudios de cursos cortos de ITU complicada excluyeron con frecuencia a pacientes con catéter permanente.",
        source: "EAU Infecciones urológicas 2026 · IDSA ITU complicada 2025 · IDSA CAUTI 2010 · EAU Infecciones urológicas 2026, tablas de pielonefritis e ITU sistémica",
        firstLineTitle: "Pautas de referencia si hay infección sistémica",
        firstLine: [
          {drug: "Ceftriaxona",dose: "2 g cada 24 h",route: "IV",duration: "Según foco, evolución y cultivos",note: "Opción si el riesgo de resistencia y el antibiograma permiten usarla. No cubre Pseudomonas."},
          {drug: "Piperacilina/tazobactam",dose: "4,5 g cada 8 h; 4,5 g cada 6 h en infusión prolongada en el esquema de dosis altas EAU",route: "IV",duration: "Según foco, evolución y cultivos",note: "Elegir según gravedad y susceptibilidad esperada. No es la opción preferida si se confirma BLEE. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."}
        ]
      }
    }
  ]
},

// ════════════════════════════════════════════
// ABDOMINAL
// ════════════════════════════════════════════
{
  id: 'infeccion-intraabdominal',
  name: 'Infección Intraabdominal',
  aliases: ['intraabdominal', 'peritonitis', 'absceso abdominal', 'abdomen', 'perforación', 'apendicitis', 'diverticulitis'],
  category: 'Abdominal',
  icon: '🏥',
  subtypes: [
    {
      id: "iia-leve",
      name: "Leve-Moderada (peritonitis localizada, no grave)",
      context: "Apendicitis perforada, diverticulitis complicada leve, absceso localizado. Sin sepsis grave.",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "1 g/200 mg c/8h",
            route: "IV",
            duration: "En general, hasta 4 días tras control adecuado del foco",
            note: "Post-control del foco quirúrgico/drenaje"
          },
          {
            drug: "Ceftriaxona + Metronidazol",
            dose: "2 g/día + 500 mg c/8h",
            route: "IV",
            duration: "En general, hasta 4 días tras control adecuado del foco"
          }
        ],
        secondLine: [
          {
            drug: "Ertapenem",
            dose: "1 g/día",
            route: "IV",
            duration: "4-7 días",
            note: "Si alergia a penicilina o enterobacterias ESBL"
          },
          {
            drug: "Ciprofloxacino + Metronidazol",
            dose: "400 mg c/12h + 500 mg c/8h",
            route: "IV",
            duration: "4-7 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Aztreonam + Metronidazol",
            allergyTo: "β-lactámicos",
            dose: "2 g c/8h + 500 mg c/8h",
            route: "IV",
            duration: "4-7 días"
          }
        ],
        notes: "Prioriza control del foco según anatomía y gravedad. Tras control adecuado, SIS recomienda cursos cortos. Si persisten signos de infección, reevalúa el foco y las complicaciones antes de prolongar el antibiótico.",
        source: "SIS 2024, tratamiento intraabdominal · IDSA 2024, evaluación y microbiología"
      }
    },
    {
      id: "iia-grave",
      name: "Grave / Sepsis Abdominal",
      context: "Peritonitis difusa, shock séptico de origen abdominal, postquirúrgico, MDR riesgo.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4,5 g c/6h",
            route: "IV",
            duration: "En general, hasta 4 días tras control adecuado del foco"
          },
          {
            drug: "Meropenem",
            dose: "1-2 g c/8h",
            route: "IV",
            duration: "En general, hasta 4 días tras control adecuado del foco",
            note: "Si MDR riesgo, fracaso previo, o Bacteroides fragilis resistente"
          }
        ],
        secondLine: [
          {
            drug: "+ Fluconazol",
            dose: "400 mg/día",
            route: "IV",
            duration: "Según evolución",
            note: "Añadir si riesgo de Candida: NPT, cirugía GI previa, inmunodepresión, fallo renal"
          },
          {
            drug: "Vancomicina · adición si hay indicación de cobertura grampositiva resistente",
            dose: "15–20 mg/kg cada 8–12 h como referencia inicial en función renal conservada",
            route: "IV",
            duration: "Según cultivos",
            note: "No añadir a todos los esquemas. Considera contexto, susceptibilidad y riesgo. Individualizar vancomicina por peso, función renal y AUC."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Aztreonam + Metronidazol + Vancomicina",
            allergyTo: "β-lactámicos",
            dose: "Aztreonam 2 g cada 8 h + metronidazol 500 mg cada 8 h + Vancomicina 15–20 mg/kg cada 8–12 h como referencia inicial con función renal conservada",
            route: "IV",
            duration: "7-14 días",
            note: "Ejemplo para alergia grave en casos seleccionados. Verificar actividad local y ajustar al paciente. Individualizar vancomicina por peso, función renal y AUC."
          }
        ],
        notes: "En sepsis, inicia antimicrobianos de forma oportuna y coordina control temprano del foco. Obtén muestras intraabdominales durante el procedimiento cuando corresponda y desescala según resultados.",
        source: "SIS 2024, tratamiento intraabdominal · IDSA 2024, evaluación y microbiología · Surviving Sepsis Campaign 2026"
      }
    },
    {
      id: "peritonitis-terciaria",
      name: "Peritonitis Terciaria (persistente/recurrente)",
      context: "Peritonitis que persiste o recae ≥48h tras cirugía. Flora MDR, Candida y Enterococcus habituales.",
      treatment: {
        firstLine: [
          {
            drug: "Meropenem",
            dose: "1 g cada 8 h como pauta de referencia",
            route: "IV",
            duration: "Individualizar tras control del foco",
            note: "Opción si el riesgo de gramnegativos resistentes lo justifica. Ajustar según función renal y protocolo local."
          }
        ],
        secondLine: [
          {
            drug: "Micafungina · adición solo si riesgo de Candida lo justifica",
            dose: "100 mg cada 24 h",
            route: "IV",
            duration: "Según diagnóstico, cultivos y evolución",
            note: "La cobertura antifúngica empírica se individualiza en sepsis de alto riesgo; no es parte obligatoria de todos los esquemas."
          }
        ],
        allergyAlternatives: [],
        notes: "Prioriza evaluación de colecciones, fugas o material que requieran control del foco. Obtén muestras, revisa antimicrobianos previos y ajusta a susceptibilidad.",
        source: "SIS 2024, tratamiento intraabdominal · IDSA 2024, evaluación y microbiología · Surviving Sepsis Campaign 2026 · ECMM/ISHAM/ASM candidiasis 2025",
        firstLineTitle: "Opciones de referencia según cultivos, gravedad y resistencia"
      }
    }
  ]
},

{
  id: 'colecistitis',
  name: 'Colecistitis Aguda',
  aliases: ['colecistitis', 'vesicula', 'vesicula biliar', 'coledocolitiasis', 'colangitis', 'biliar', 'tokyo'],
  category: 'Abdominal',
  icon: '🫘',
  subtypes: [
    {
      id: "colecistitis-grado-1-2",
      name: "Grado I-II (Leve-Moderada)",
      context: "Sin disfunción orgánica. Tokyo Grade I-II. Candidato a colecistectomía.",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "1g/200mg c/8h",
            route: "IV",
            duration: "Fase inicial si se indica; sin pauta posoperatoria rutinaria si no complicada y hay control"
          },
          {
            drug: "Ceftriaxona",
            dose: "2g/día",
            route: "IV",
            duration: "Fase inicial si se indica; sin pauta posoperatoria rutinaria si no complicada y hay control",
            note: "+ Metronidazol 500mg c/8h IV si contaminación biliar"
          }
        ],
        secondLine: [
          {
            drug: "Ciprofloxacino",
            dose: "400mg c/12h",
            route: "IV",
            duration: "24-48h post-cirugía",
            note: "+ Metronidazol 500mg c/8h IV"
          },
          {
            drug: "Ertapenem",
            dose: "1g/día",
            route: "IV",
            duration: "24-48h post-cirugía",
            note: "Si alergia a penicilinas y cefalosporinas"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Ciprofloxacino + Metronidazol",
            allergyTo: "β-lactámicos",
            dose: "Cipro 400mg c/12h + Metro 500mg c/8h",
            route: "IV",
            duration: "24-48h post-cirugía"
          }
        ],
        notes: "En colecistitis aguda no complicada controlada con colecistectomía, WSES recomienda evitar antibióticos posoperatorios de rutina.",
        source: "WSES 2020, colecistitis aguda calculosa · SIS 2024, control del foco y duración · SSC 2026"
      }
    },
    {
      id: "colecistitis-grado-3",
      name: "Grado III (Severa) — Disfunción orgánica",
      context: "Disfunción de al menos un órgano. Tokyo Grade III. Alto riesgo quirúrgico.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4.5g c/6h",
            route: "IV",
            duration: "Según control del foco y evolución; cursos cortos si se logra control adecuado"
          },
          {
            drug: "Meropenem",
            dose: "1g c/8h",
            route: "IV",
            duration: "Según control del foco y evolución; cursos cortos si se logra control adecuado",
            note: "Si riesgo de MDR o fallo previo a otras pautas"
          }
        ],
        secondLine: [
          {
            drug: "Cefepima + Metronidazol",
            dose: "Cefepima 2g c/8h + Metro 500mg c/8h",
            route: "IV",
            duration: "5-7 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Aztreonam + Metronidazol",
            allergyTo: "β-lactámicos (alergia severa)",
            dose: "Aztreonam 2g c/8h + Metro 500mg c/8h",
            route: "IV",
            duration: "5-7 días"
          }
        ],
        notes: "Si la cirugía urgente no es viable, valora drenaje vesicular con el equipo tratante. Cobertura antifúngica solo si riesgo y contexto la justifican; ajusta a cultivos.",
        source: "WSES 2020, colecistitis aguda calculosa · SIS 2024, control del foco y duración · SSC 2026"
      }
    }
  ]
},

{
  id: 'clostridium-difficile',
  name: 'Infección por Clostridioides difficile (CDI)',
  aliases: ['clostridium', 'clostridioides', 'cdi', 'cdiff', 'diarrea antibioticos', 'pseudomembranosa', 'colitis', 'metronidazol colitis'],
  category: 'Abdominal',
  icon: '🦠',
  subtypes: [
    {
      id: "cdi-leve",
      name: "Primer episodio — Leve-Moderada",
      context: "Episodio inicial no grave: leucocitos ≤15.000/µL y creatinina sérica <1,5 mg/dL, sin datos de fulminancia.",
      treatment: {
        firstLine: [
          {
            drug: "Fidaxomicina",
            dose: "200 mg cada 12 h",
            route: "VO",
            duration: "10 días",
            note: "Pauta preferida si está disponible para episodio inicial no fulminante."
          },
          {
            drug: "Vancomicina",
            dose: "125 mg cada 6 h",
            route: "VO",
            duration: "10 días",
            note: "Alternativa aceptada en episodio inicial no fulminante."
          }
        ],
        secondLine: [
          {
            drug: "Metronidazol",
            dose: "500 mg cada 8 h",
            route: "VO",
            duration: "10–14 días",
            note: "Solo en episodio inicial no grave si fidaxomicina y vancomicina no están disponibles."
          }
        ],
        allergyAlternatives: [],
        notes: "⚠️ SUSPENDER el antibiótico causante si es posible. No usar Vancomicina IV (no alcanza lumen intestinal). Medidas de aislamiento de contacto.",
        source: "SHEA/IDSA 2021, tabla 1 · IDSA/SHEA 2017, criterios de gravedad"
      }
    },
    {
      id: "cdi-grave",
      name: "Grave o fulminante · separar antes de elegir la pauta",
      context: "La gravedad se apoya en leucocitos y creatinina. Hipotensión o shock, íleo o megacolon indican enfermedad fulminante.",
      treatment: {
        firstLine: [
          {
            drug: "Fidaxomicina",
            dose: "200 mg cada 12 h",
            route: "VO",
            duration: "10 días",
            note: "Pauta preferida si está disponible para episodio inicial no fulminante."
          },
          {
            drug: "Vancomicina",
            dose: "125 mg cada 6 h",
            route: "VO",
            duration: "10 días",
            note: "Alternativa aceptada en episodio inicial no fulminante."
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina + metronidazol",
            dose: "Vancomicina 500 mg cada 6 h + metronidazol 500 mg cada 8 h",
            route: "Vancomicina VO/SNG; metronidazol IV",
            duration: "Individualizar según evolución y equipo tratante",
            note: "Añadir metronidazol IV, especialmente si hay íleo."
          },
          {
            drug: "Vancomicina rectal · adición en íleo",
            dose: "500 mg en aproximadamente 100 mL de solución salina cada 6 h",
            route: "Rectal, enema de retención",
            duration: "Según evolución",
            note: "Adición a la pauta anterior cuando hay íleo, con supervisión especialista."
          }
        ],
        allergyAlternatives: [],
        notes: "En enfermedad fulminante, solicita valoración urgente y participación quirúrgica según hallazgos y evolución.",
        source: "SHEA/IDSA 2021, tabla 1 · IDSA/SHEA 2017, criterios de gravedad",
        firstLineTitle: "Episodio grave sin fulminancia",
        secondLineTitle: "Solo si es fulminante"
      }
    },
    {
      id: "cdi-recurrente",
      name: "Recurrente (≥1 episodio previo)",
      context: "Recaída dentro de 8 semanas del episodio inicial. Mayor riesgo en >65 años, inmunosuprimidos.",
      treatment: {
        firstLine: [
          {
            drug: "Fidaxomicina",
            dose: "200 mg cada 12 h durante 10 días, o cada 12 h los días 1–5 y cada 48 h desde el día 7 hasta el 25",
            route: "VO",
            duration: "Según esquema",
            note: "Primera recurrencia o recurrencias posteriores."
          },
          {
            drug: "Vancomicina descendente y pulsada",
            dose: "125 mg cada 6 h durante 10–14 días, cada 12 h 7 días, cada 24 h 7 días y luego cada 48–72 h durante 2–8 semanas",
            route: "VO",
            duration: "Según la pauta escalonada",
            note: "Ejemplo de pauta; alternativa aceptada para la primera recurrencia."
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina seguida de rifaximina",
            dose: "Vancomicina 125 mg cada 6 h durante 10 días; luego rifaximina 400 mg cada 8 h durante 20 días",
            route: "VO",
            duration: "10 días + 20 días",
            note: "Opción de la guía para recurrencias múltiples."
          }
        ],
        allergyAlternatives: [],
        notes: "En recurrencias múltiples considera terapias de microbiota según disponibilidad, elegibilidad y supervisión especializada.",
        source: "SHEA/IDSA 2021, tabla 1 · IDSA/SHEA 2017, criterios de gravedad"
      }
    }
  ]
},

// ════════════════════════════════════════════
// PIEL Y TEJIDOS BLANDOS
// ════════════════════════════════════════════
{
  id: 'celulitis-erisipela',
  name: 'Celulitis / Erisipela',
  aliases: ['celulitis', 'erisipela', 'piel', 'tejidos blandos', 'infeccion piel', 'eritema', 'fascitis'],
  category: 'Piel y Tejidos Blandos',
  icon: '🩹',
  subtypes: [
    {
      id: "celulitis-leve",
      name: "Leve — Ambulatoria (sin factores complicantes)",
      context: "Eritema, calor, edema sin absceso. Sin sistémica. Sin MRSA riesgo. S. pyogenes o S. aureus MSSA probable.",
      treatment: {
        firstLine: [
          {
            drug: "Cefalexina",
            dose: "500 mg c/6h",
            route: "VO",
            duration: "5 días si hay mejoría; prolongar si no mejora según reevaluación"
          },
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "875/125 mg c/12h",
            route: "VO",
            duration: "5 días si hay mejoría; prolongar si no mejora según reevaluación"
          }
        ],
        secondLine: [
          {
            drug: "Clindamicina",
            dose: "300-450 mg c/8h",
            route: "VO",
            duration: "5-7 días",
            note: "Si MRSA comunitario posible o alergia a β-lactámicos"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina",
            allergyTo: "β-lactámicos",
            dose: "300-450 mg c/8h",
            route: "VO",
            duration: "5-7 días"
          },
          {
            drug: "TMP/SMX + Amoxicilina",
            allergyTo: "β-lactámicos (MRSA + Streptococcus)",
            dose: "160/800 mg c/12h + 500 mg c/8h",
            route: "VO",
            duration: "5-7 días"
          }
        ],
        notes: "Define si hay colección o purulencia, que requiere otro enfoque. Si el cuadro es no purulento, dirige cobertura a estreptococos; amplía a MRSA solo según factores de riesgo. Reevalúa pronto si progresa o hay toxicidad.",
        source: "CDC · Group A Streptococcal Cellulitis · IDSA 2014, infecciones de piel y tejidos blandos · UCSF IDMP, dosis"
      }
    },
    {
      id: "celulitis-moderada",
      name: "Moderada-Grave — Hospitalizada (con factores de riesgo)",
      context: "Fiebre alta, afectación sistémica, DM, inmunosupresión, linfedema, fallo de tratamiento oral.",
      treatment: {
        firstLine: [
          {
            drug: "Cefazolina",
            dose: "2 g c/8h",
            route: "IV",
            duration: "5 días si hay mejoría; prolongar si no mejora según reevaluación",
            note: "MSSA probable. Desescalar a VO en 48-72h."
          },
          {
            drug: "Cloxacilina",
            dose: "1-2 g c/6h",
            route: "IV",
            duration: "5 días si hay mejoría; prolongar si no mejora según reevaluación"
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina",
            dose: "15-20 mg/kg c/12h",
            route: "IV",
            duration: "Hasta mejoría → VO",
            note: "Si MRSA riesgo: celulitis purulenta, herida por punción, MRSA previo, antibióticos recientes"
          },
          {
            drug: "Daptomicina",
            dose: "6 mg/kg/día",
            route: "IV",
            duration: "5-10 días",
            note: "Alternativa a Vancomicina en MRSA"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina IV",
            allergyTo: "β-lactámicos",
            dose: "600-900 mg c/8h",
            route: "IV",
            duration: "5-10 días",
            note: "Comprobar sensibilidad (resistencia inductible D-test)"
          }
        ],
        notes: "Define si hay colección o purulencia, que requiere otro enfoque. Si el cuadro es no purulento, dirige cobertura a estreptococos; amplía a MRSA solo según factores de riesgo. Reevalúa pronto si progresa o hay toxicidad.",
        source: "CDC · Group A Streptococcal Cellulitis · IDSA 2014, infecciones de piel y tejidos blandos · UCSF IDMP, dosis"
      }
    },
    {
      id: "fascitis-necrotizante",
      name: "Fascitis Necrotizante — Urgencia Quirúrgica",
      context: "Dolor desproporcionado, crepitación, gas en TC, rápida progresión, fallo orgánico. EMERGENCIA.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina/tazobactam + linezolid",
            dose: "Piperacilina/tazobactam 4,5 g cada 6 h + linezolid 600 mg cada 12 h",
            route: "IV",
            duration: "Guiar por desbridamiento, evolución y cultivos",
            note: "Ejemplo de cobertura empírica amplia. Revisar función renal, fármacos concomitantes y epidemiología."
          },
          {
            drug: "Meropenem + vancomicina",
            dose: "Meropenem 1 g cada 8 h + Vancomicina 15–20 mg/kg cada 8–12 h como referencia inicial con función renal conservada",
            route: "IV",
            duration: "Guiar por control del foco",
            note: "Alternativa según riesgo y protocolo. Individualizar vancomicina por peso, función renal y AUC."
          }
        ],
        secondLine: [
          {
            drug: "Penicilina G + clindamicina · estreptococo del grupo A documentado",
            dose: "Penicilina G 2–4 millones de unidades cada 4–6 h + clindamicina 600–900 mg cada 8 h",
            route: "IV",
            duration: "Según evolución y control del foco",
            note: "Tratamiento dirigido. No sustituye el desbridamiento."
          }
        ],
        allergyAlternatives: [],
        notes: "Emergencia quirúrgica. Solicita exploración y desbridamiento urgentes cuando se sospecha; un puntaje bajo no descarta infección necrotizante ni debe retrasar cirugía.",
        source: "IDSA 2014, infecciones necrotizantes, tabla 4 · UCSF IDMP, dosis en adultos"
      }
    }
  ]
},

{
  id: 'pie-diabetico',
  name: 'Pie Diabético Infectado',
  aliases: ['pie diabetico', 'pie diabético', 'diabetes pie', 'ulcera pie', 'osteomielitis pie', 'gangrena diabetica'],
  category: 'Piel y Tejidos Blandos',
  icon: '🩹',
  subtypes: [
    {
      id: "pie-diabetico-leve",
      name: "Leve — Ambulatoria (IDSA: infección superficial)",
      context: "Úlcera <2 cm eritema, sin afectación sistémica, sin isquemia significativa.",
      treatment: {
        firstLine: [
          {
            drug: "Cefalexina",
            dose: "500 mg cada 6 h",
            route: "VO",
            duration: "1–2 semanas",
            note: "Opción contra estreptococos y MSSA cuando sea apropiado. Dosis de referencia en adultos; ajustar según función renal."
          },
          {
            drug: "Amoxicilina/clavulanato",
            dose: "875/125 mg cada 12 h",
            route: "VO",
            duration: "1–2 semanas",
            note: "Alternativa si antecedentes o factores clínicos justifican espectro más amplio. Dosis de referencia en adultos; ajustar según función renal."
          }
        ],
        secondLine: [
          {
            drug: "TMP/SMX",
            dose: "160/800 mg c/12h",
            route: "VO",
            duration: "7-14 días",
            note: "Si MRSA riesgo: antibióticos previos, infección purulenta"
          },
          {
            drug: "Doxiciclina",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "7-14 días",
            note: "Si MRSA riesgo y TMP/SMX contraindicado"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina",
            allergyTo: "β-lactámicos",
            dose: "300-450 mg c/8h",
            route: "VO",
            duration: "7-14 días"
          }
        ],
        notes: "No tratar úlceras sin infección clínica. Valora perfusión, profundidad y posibilidad de osteomielitis. Ajusta por cultivos si está indicado.",
        source: "IWGDF/IDSA 2023, recomendaciones 11–15 · UCSF IDMP, dosis en adultos"
      }
    },
    {
      id: "pie-diabetico-grave",
      name: "Moderado-Grave — Hospitalizado (osteomielitis, isquemia)",
      context: "Celulitis >2 cm, afectación profunda, osteomielitis, isquemia, crepitación, sepsis.",
      treatment: {
        firstLine: [
          {
            drug: "Ampicilina/sulbactam",
            dose: "3 g cada 6 h",
            route: "IV",
            duration: "Según profundidad y control del foco",
            note: "Opción en infección polimicrobiana cuando la epidemiología la respalda. Dosis de referencia en adultos; ajustar según función renal."
          },
          {
            drug: "Piperacilina/tazobactam",
            dose: "4,5 g cada 6 h como pauta de referencia",
            route: "IV",
            duration: "Según profundidad y control del foco",
            note: "Reservar cobertura amplia cuando el riesgo microbiológico lo justifique; no cubrir Pseudomonas por defecto. Dosis de referencia en adultos; ajustar según función renal."
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina · adición si riesgo de MRSA",
            dose: "15–20 mg/kg cada 8–12 h como referencia inicial con función renal conservada",
            route: "IV",
            duration: "Según cultivo y foco",
            note: "Monitorizar AUC y función renal."
          }
        ],
        allergyAlternatives: [],
        notes: "Consulta urgente a cirugía si hay gangrena extensa, colección profunda, síndrome compartimental, necrosis o isquemia grave. En tejidos blandos la duración usual es 1–2 semanas. En osteomielitis sin resección ósea, 6 semanas; tras amputación menor con cultivo óseo de margen positivo, hasta 3 semanas.",
        source: "IWGDF/IDSA 2023, recomendaciones 12–20 y tabla 5 · UCSF IDMP, dosis en adultos"
      }
    }
  ]
},

// ════════════════════════════════════════════
// SNC
// ════════════════════════════════════════════
{
  id: 'meningitis-bacteriana',
  name: 'Meningitis Bacteriana Aguda',
  aliases: ['meningitis', 'meningococo', 'neumococo', 'snc', 'lcr', 'puncion lumbar', 'rigidez nuca', 'kernig', 'brudzinski'],
  category: 'SNC',
  icon: '🧠',
  subtypes: [
    {
      id: "meningitis-adulto-joven",
      name: "Comunitaria en adultos · sin factores de riesgo de Listeria",
      context: "Urgencia hospitalaria. Selecciona el escenario con cobertura de Listeria si hay factores de riesgo.",
      treatment: {
        approach: [
          "Obtén hemocultivos y realiza punción lumbar antes del antibiótico si es segura y no retrasa el tratamiento. Si se difiere la punción o se necesita neuroimagen, inicia el tratamiento sin esperar.",
          "Ceftriaxona o cefotaxima IV a dosis meníngeas según protocolo local. Si existe alergia grave, solicita orientación urgente de infectología para elegir la alternativa.",
          "En zonas con resistencia neumocócica elevada a penicilina o cefalosporinas de tercera generación, considera añadir vancomicina de acuerdo con el protocolo local.",
          "Ante sospecha fuerte, administra dexametasona antes o junto a la primera dosis si es posible. No retrases el antibiótico por el corticoide. Reevalúa su continuidad cuando se identifique el patógeno."
        ],
        notes: "Ajusta al microorganismo y su susceptibilidad. La duración depende de la etiología y de la evolución clínica.",
        source: "OMS 2025, meningitis comunitaria · NICE NG240, recomendaciones 1.4, 1.6 y 1.8 · UCSF IDMP, Meningitis en adultos y dosificación",
        firstLineTitle: "Pauta empírica y cobertura adicional",
        firstLine: [
          {drug: "Ceftriaxona",dose: "2 g cada 12 h",route: "IV",duration: "Según etiología",note: "Base del tratamiento empírico comunitario en adultos. Considerar cobertura adicional según el escenario."},
          {drug: "Vancomicina · adición según riesgo",dose: "15–20 mg/kg cada 8–12 h como pauta inicial habitual en adulto con función renal conservada",route: "IV",duration: "Hasta ajustar por microbiología",note: "Individualizar según peso, función renal y monitorización. Añadir si lo indica la resistencia neumocócica local o el protocolo institucional."}
        ]
      }
    },
    {
      id: "meningitis-mayor-50",
      name: "Comunitaria en adultos · con riesgo de Listeria",
      context: "La OMS 2025 considera edad mayor de 60 años, embarazo e inmunosupresión como factores de riesgo. Algunos protocolos locales usan umbrales distintos.",
      treatment: {
        approach: [
          "Obtén hemocultivos y realiza punción lumbar antes del antibiótico si es segura y no retrasa el tratamiento. Si se difiere la punción o se necesita neuroimagen, inicia el tratamiento sin esperar.",
          "Añade ampicilina o amoxicilina IV a ceftriaxona o cefotaxima. Las cefalosporinas carecen de actividad frente a Listeria. Si existe alergia grave, acuerda una alternativa que mantenga esa cobertura.",
          "En zonas con resistencia neumocócica elevada a penicilina o cefalosporinas de tercera generación, considera añadir vancomicina de acuerdo con el protocolo local.",
          "Ante sospecha fuerte, administra dexametasona antes o junto a la primera dosis si es posible. No retrases el antibiótico por el corticoide. Reevalúa su continuidad cuando se identifique el patógeno."
        ],
        notes: "Si se confirma Listeria, la OMS recoge 21 días de tratamiento dirigido. Ajusta el régimen a cultivos, susceptibilidad y evolución.",
        source: "OMS 2025, meningitis comunitaria · NICE NG240, recomendaciones 1.4, 1.6 y 1.8 · UCSF IDMP, Meningitis y dosificación en adultos; OMS 2025, tabla 3.2",
        firstLineTitle: "Pauta empírica y cobertura adicional",
        firstLine: [
          {drug: "Ceftriaxona + ampicilina",dose: "Ceftriaxona 2 g cada 12 h + ampicilina 2 g cada 4 h",route: "IV",duration: "Según etiología; Listeria confirmada: 21 días",note: "Ampicilina aporta cobertura de Listeria. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."},
          {drug: "Vancomicina · adición según riesgo",dose: "15–20 mg/kg cada 8–12 h como pauta inicial habitual en adulto con función renal conservada",route: "IV",duration: "Hasta ajustar por microbiología",note: "Individualizar según peso, función renal y monitorización. Añadir si lo indica la resistencia neumocócica local o el protocolo institucional."}
        ]
      }
    },
    {
      id: "meningitis-posquirurgica",
      name: "Ventriculitis o meningitis asociada a neurocirugía o dispositivo",
      context: "Incluye derivaciones o drenajes de LCR y cuadros tras neurocirugía.",
      treatment: {
        approach: [
          "Obtén cultivos y coordina la evaluación con infectología y neurocirugía.",
          "IDSA recomienda vancomicina más un betalactámico antipseudomónico: cefepima, ceftazidima o meropenem, según susceptibilidad local.",
          "Si hay una derivación de LCR infectada, coordina su retirada y el manejo del drenaje. Valora rifampicina en combinación para infección estafilocócica susceptible con material intracraneal o espinal."
        ],
        notes: "Reserva la vía intraventricular para casos seleccionados con mala respuesta al tratamiento sistémico, bajo manejo especializado. Ajusta la duración a cultivos, microorganismo y evolución.",
        source: "IDSA 2017 · Ventriculitis y meningitis asociadas a la atención sanitaria, recomendaciones 37, 44, 55 y 62–65 · UCSF IDMP, Meningitis y dosificación en adultos",
        firstLineTitle: "Pautas empíricas de referencia",
        firstLine: [
          {drug: "Vancomicina + cefepima",dose: "Vancomicina: 15–20 mg/kg cada 8–12 h como referencia inicial; cefepima: 2 g cada 8 h",route: "IV",duration: "Según microorganismo, cultivos y control del foco",note: "Dosis de referencia en adultos con función renal conservada. Individualizar vancomicina con monitorización. Elegir el betalactámico según susceptibilidad local."},
          {drug: "Vancomicina + meropenem",dose: "Vancomicina: 15–20 mg/kg cada 8–12 h como referencia inicial; meropenem: 2 g cada 8 h",route: "IV",duration: "Según microorganismo, cultivos y control del foco",note: "Alternativa si el perfil local respalda meropenem. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."}
        ]
      }
    }
  ]
},

// ════════════════════════════════════════════
// CARDIOVASCULAR / SISTÉMICO
// ════════════════════════════════════════════
{
  id: 'endocarditis',
  name: 'Endocarditis Infecciosa (EI)',
  aliases: ['endocarditis', 'valvula', 'bacteriemia staph', 'válvula protésica', 'pve', 'nve', 'streptococcus valvula', 'viridans'],
  category: 'Cardiovascular',
  icon: '🫀',
  subtypes: [
    {
      id: "ei-vn-streptococcus",
      name: "Válvula nativa · estreptococos identificados",
      context: "Tratamiento dirigido de estreptococos orales o S. gallolyticus. Confirma la susceptibilidad.",
      treatment: {
        approachTitle: "Tratamiento dirigido",
        approach: [
          "Cuando el aislamiento es sensible, ESC contempla penicilina G, amoxicilina o ceftriaxona. El régimen exacto depende de la CMI y del contexto clínico.",
          "La pauta corta de dos semanas en combinación con aminoglucósido se reserva a casos seleccionados de válvula nativa sin complicaciones y con función renal normal."
        ],
        notes: "Obtén ecocardiografía y coordina la valoración de complicaciones y la duración con el equipo de endocarditis.",
        source: "ESC 2023 · Sección 7.2 · ESC 2023, tabla 7",
        firstLineTitle: "Pautas dirigidas de referencia",
        firstLine: [
          {drug: "Ceftriaxona",dose: "2 g cada 24 h",route: "IV",duration: "4 semanas",note: "Para estreptococos orales o S. gallolyticus sensibles en válvula nativa."},
          {drug: "Penicilina G",dose: "12–18 millones de unidades/día, en 4–6 dosis o infusión continua",route: "IV",duration: "4 semanas",note: "Alternativa en la misma población, según susceptibilidad."}
        ]
      }
    },
    {
      id: "ei-vn-staphylococcus",
      name: "Válvula nativa · Staphylococcus aureus identificado",
      context: "Tratamiento dirigido. Diferencia sensible a meticilina (MSSA) de resistente (MRSA).",
      treatment: {
        approachTitle: "Tratamiento dirigido",
        approach: [
          "En MSSA, ESC recomienda un betalactámico antiestafilocócico o cefazolina según el caso. En MRSA, usa un esquema dirigido con monitorización y ajuste al paciente.",
          "Evita añadir aminoglucósidos de rutina en endocarditis estafilocócica de válvula nativa. Confirma aclaramiento de la bacteriemia y busca complicaciones."
        ],
        notes: "La elección y duración dependen de la susceptibilidad, la localización, la evolución y las complicaciones.",
        source: "ESC 2023 · Secciones 7.6 y 7.7 · ESC 2023, tabla 8 · Consenso ASHP/IDSA 2020 de monitorización de vancomicina",
        firstLineTitle: "Pautas dirigidas de referencia",
        firstLine: [
          {drug: "Cloxacilina · MSSA",dose: "12 g/día repartidos en 4–6 dosis",route: "IV",duration: "4–6 semanas",note: "Alternativa a cefazolina para válvula nativa. Confirmar susceptibilidad."},
          {drug: "Cefazolina · MSSA",dose: "2 g cada 8 h",route: "IV",duration: "4–6 semanas",note: "Alternativa a cloxacilina para válvula nativa. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."},
          {drug: "Vancomicina · MRSA",dose: "15–20 mg/kg de peso real cada 8–12 h como pauta inicial habitual en adultos con función renal conservada",route: "IV",duration: "4–6 semanas según evolución y complicaciones",note: "Optimizar según función renal y monitorización AUC; para infección grave por MRSA, objetivo AUC/MIC de 400–600 cuando la MIC es 1 mg/L (consenso ASHP/IDSA 2020)."}
        ]
      }
    },
    {
      id: "ei-valvula-protesica",
      name: "Válvula protésica · empírico y dirigido",
      context: "Distingue prótesis precoz o exposición sanitaria de prótesis tardía de adquisición comunitaria.",
      treatment: {
        approach: [
          "Obtén tres juegos de hemocultivos antes del antibiótico si es posible e involucra al equipo de endocarditis.",
          "Adapta la cobertura empírica a la fecha de implantación, adquisición, exposición a antibióticos y epidemiología local. Ajusta a tratamiento dirigido al recibir cultivos.",
          "Cuando la rifampicina esté indicada por infección de material protésico, ESC recomienda incorporarla tras 3–5 días de tratamiento eficaz y una vez aclarada la bacteriemia."
        ],
        notes: "Valora complicaciones y necesidad de cirugía. Revisa interacciones antes de añadir rifampicina.",
        source: "ESC 2023 · Secciones 7.1, 7.6 y 7.12 · ESC 2023, tabla 8",
        firstLineTitle: "Pauta dirigida de referencia para MSSA confirmado",
        firstLine: [
          {drug: "Cloxacilina + rifampicina + gentamicina",dose: "Cloxacilina: 12 g/día en 4–6 dosis. Rifampicina: 900 mg/día en 3 dosis. Gentamicina: 3 mg/kg cada 24 h como referencia inicial.",route: "Cloxacilina y gentamicina IV; rifampicina VO o IV",duration: "Cloxacilina y rifampicina: al menos 6 semanas. Gentamicina: primeras 2 semanas.",note: "Esquema dirigido de la tabla 8 de ESC 2023. Iniciar la rifampicina cuando corresponda, tras 3–5 días de tratamiento eficaz y aclaramiento de la bacteriemia. Individualizar gentamicina según función renal y niveles."}
        ]
      }
    }
  ]
},

{
  id: 'sepsis-shock-septico',
  name: 'Sepsis / Shock Séptico',
  aliases: ['sepsis', 'shock septico', 'shock', 'bacteriemia', 'septicemia', 'sofa', 'qsofa', 'sepsis grave', 'uci'],
  category: 'Cardiovascular',
  icon: '🚨',
  subtypes: [
    {
      id: 'sepsis-respiratoria',
      name: 'Foco Respiratorio',
      context: 'Sepsis con origen pulmonar probable. Infiltrado en Rx/TC.',
      treatment: {
        approach: [
          "Distingue neumonía comunitaria de neumonía hospitalaria o asociada a ventilación. Usa la ruta correspondiente de la guía y el protocolo institucional para el esquema inicial.",
          "Valora antecedentes de aislamiento, exposición reciente a antibióticos y riesgo local de microorganismos resistentes antes de ampliar cobertura.",
          "Obtén las muestras oportunamente y ajusta el espectro según resultados y evolución clínica."
        ],
        notes: "SSC 2026 en adultos: si hay shock séptico o sepsis probable/confirmada, iniciar antimicrobianos de inmediato, idealmente en la primera hora. En sepsis posible sin shock, hacer evaluación rápida e iniciar dentro de 3 horas si persiste la sospecha. Obtener hemocultivos cuanto antes, idealmente antes del antibiótico.",
        source: "Surviving Sepsis Campaign 2026 · ATS/IDSA NAC 2019 · ATS NAC 2025 · ATS/IDSA HAP/VAP 2016, tablas 3–4",
        firstLineTitle: "Ejemplos en adultos según origen",
        firstLine: [
          {drug: "Ceftriaxona + azitromicina · NAC grave sin riesgo de MRSA ni Pseudomonas",dose: "Ceftriaxona 1–2 g cada 24 h + azitromicina 500 mg cada 24 h",route: "IV",duration: "NAC grave: al menos 5 días y según estabilidad y complicaciones",note: "Régimen de NAC, no extrapolar a neumonía hospitalaria o asociada a ventilación."},
          {drug: "Cefepima · opción de base para neumonía hospitalaria o asociada a ventilación",dose: "2 g cada 8 h",route: "IV",duration: "Habitualmente 7 días, según evolución",note: "La necesidad de cobertura adicional anti-MRSA o antipseudomónica depende del riesgo y antibiograma. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."}
        ]
      }
    },
    {
      id: 'sepsis-urinaria',
      name: 'Foco Urinario (Urosepsis)',
      context: 'Sepsis de origen urinario. Pielonefritis, prostatitis, CAUTI.',
      treatment: {
        approach: [
          "Distingue infección con sepsis o shock de infección sin sepsis. Obtén urocultivo y, ante sepsis, hemocultivos cuanto antes, idealmente antes del antibiótico sin retrasar su inicio.",
          "Revisa los cultivos previos, antibióticos recientes, alergias, embarazo, función renal e interacciones. En sepsis utiliza el antibiograma local si es reciente y pertinente a ese paciente.",
          "Entre las clases que IDSA considera para sepsis de foco urinario están las cefalosporinas de tercera o cuarta generación, piperacilina-tazobactam, carbapenémicos y fluoroquinolonas. La selección depende de la gravedad, el riesgo individual y la susceptibilidad esperada.",
          "Busca obstrucción o dispositivos que requieran control del foco. Ajusta y estrecha el tratamiento al identificar el microorganismo. Ante sospecha de BLEE o carbapenemasa, individualiza según antecedentes y consulta la guía de resistencia."
        ],
        notes: "SSC 2026 en adultos: si hay shock séptico o sepsis probable/confirmada, iniciar antimicrobianos de inmediato, idealmente en la primera hora. En sepsis posible sin shock, hacer evaluación rápida e iniciar dentro de 3 horas si persiste la sospecha. Obtener hemocultivos cuanto antes, idealmente antes del antibiótico. Si la ITU complicada mejora con terapia eficaz, IDSA 2025 sugiere 5–7 días con una fluoroquinolona o 7 días con otro antibiótico, desde el primer día de terapia eficaz. Individualiza en sepsis grave, absceso, obstrucción, prostatitis, inmunosupresión, enfermedad renal o catéter, escenarios poco representados en los estudios.",
        source: "Surviving Sepsis Campaign 2026 · IDSA ITU complicada 2025 · EAU Infecciones urológicas 2026 · IDSA resistencia gramnegativa 2024 · EAU Infecciones urológicas 2026, tabla 6",
        firstLineTitle: "Pautas empíricas de referencia según riesgo y antibiograma",
        firstLine: [
          {drug: "Ceftriaxona",dose: "2 g cada 24 h",route: "IV",duration: "Según foco, evolución y cultivos",note: "Opción si el riesgo de resistencia y el antibiograma permiten usarla. No cubre Pseudomonas."},
          {drug: "Piperacilina/tazobactam",dose: "4,5 g cada 8 h; 4,5 g cada 6 h en infusión prolongada en el esquema de dosis altas EAU",route: "IV",duration: "Según foco, evolución y cultivos",note: "Elegir según gravedad y susceptibilidad esperada. No es la opción preferida si se confirma BLEE. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."},
          {drug: "Meropenem",dose: "1 g cada 8 h",route: "IV",duration: "Según foco, evolución y cultivos",note: "Opción en enfermedad crítica o alto riesgo de BLEE según antecedentes y protocolo. Dosis de referencia en adultos. Ajustar el intervalo según función renal y protocolo local."}
        ]
      }
    },
    {
      id: "sepsis-abdominal",
      name: "Foco Abdominal",
      context: "Sepsis de origen intraabdominal. Peritonitis, absceso, colecistitis, pancreatitis infectada.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4,5 g c/6h",
            route: "IV",
            duration: "En general, hasta 4 días tras control adecuado del foco"
          },
          {
            drug: "Meropenem",
            dose: "1-2 g c/8h",
            route: "IV",
            duration: "En general, hasta 4 días tras control adecuado del foco",
            note: "Si MDR riesgo, ESBL previo, peritonitis posquirúrgica"
          }
        ],
        secondLine: [
          {
            drug: "+ Fluconazol o Micafungina",
            dose: "400 mg/día / 100 mg/día",
            route: "IV",
            duration: "Según cultivos",
            note: "Si Candida riesgo: NPT, inmunosupresión, cirugía GI recurrente, hemocultivos previos con Candida"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Aztreonam + Metronidazol + Vancomicina",
            allergyTo: "β-lactámicos",
            dose: "2 g c/8h + 500 mg c/8h + 15 mg/kg c/12h",
            route: "IV",
            duration: "7-14 días"
          }
        ],
        notes: "SSC 2026: antimicrobianos de inmediato, idealmente dentro de la primera hora si hay shock o sepsis probable/confirmada. Si es sepsis posible sin shock, evalúa rápidamente e inicia dentro de 3 horas si persiste la sospecha. Toma hemocultivos cuanto antes, idealmente antes del antibiótico. Selecciona cobertura con el protocolo local y reevalúa diariamente. Si se requiere control del foco, promueve su realización temprana, idealmente dentro de 6 horas; tras control adecuado, la pauta suele ser corta.",
        source: "Surviving Sepsis Campaign 2026 · SIS 2024, tratamiento intraabdominal · IDSA 2024, evaluación y microbiología"
      }
    },
    {
      id: "sepsis-sin-foco",
      name: "Sin Foco Identificado",
      context: "Sepsis sin origen claro. Cobertura empírica amplia hasta identificar microorganismo.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina/tazobactam",
            dose: "4,5 g cada 6 h",
            route: "IV",
            duration: "Reevaluar diariamente y dirigir en cuanto sea posible",
            note: "Ejemplo si el riesgo y el protocolo local lo respaldan. Ajustar por función renal."
          },
          {
            drug: "Meropenem",
            dose: "1 g cada 8 h como referencia inicial en adultos con función renal conservada",
            route: "IV",
            duration: "Reevaluar diariamente",
            note: "Reservar para un escenario con riesgo microbiológico que lo justifique."
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina · añadir si hay riesgo de MRSA u otro grampositivo resistente pertinente",
            dose: "15–20 mg/kg cada 8–12 h como referencia en adultos con función renal conservada",
            route: "IV",
            duration: "Reevaluar con cultivos",
            note: "Ajustar por peso, función renal y monitorización."
          }
        ],
        allergyAlternatives: [],
        notes: "Busca foco y cultivos cuanto antes. En shock o sepsis probable o confirmada, inicia de inmediato, idealmente en la primera hora. En sepsis posible sin shock, evalúa rápidamente y trata dentro de 3 horas si persiste la sospecha. No añadas cobertura de resistentes de forma automática; desescala y ajusta duración al foco, control y evolución.",
        source: "SSC 2026 · UCSF IDMP, dosis en adultos · Consenso ASHP/IDSA vancomicina 2020",
        firstLineTitle: "Ejemplos de base empírica · elegir según foco probable y antibiograma"
      }
    }
  ]
},

{
  id: 'candidemia',
  name: 'Candidemia / Infección Fúngica Invasiva',
  aliases: ['candidemia', 'candida', 'hongos', 'fungemia', 'micafungina', 'anidulafungina', 'voriconazol', 'aspergilosis'],
  category: 'Cardiovascular',
  icon: '🦠',
  subtypes: [
    {
      id: "candidemia-no-neutropenico",
      name: "Candidemia — No Neutropénico",
      context: "Candida en hemocultivo. NPT, catéter central, antibióticos prolongados, cirugía GI, UCI prolongada.",
      treatment: {
        firstLine: [
          {
            drug: "Micafungina",
            dose: "100 mg cada 24 h",
            route: "IV",
            duration: "Al menos 14 días desde el aclaramiento documentado, si no hay focos profundos y se resuelven los síntomas",
            note: "Equinocandina inicial de referencia en adultos."
          },
          {
            drug: "Anidulafungina",
            dose: "200 mg de carga; luego 100 mg cada 24 h",
            route: "IV",
            duration: "Al menos 14 días desde el aclaramiento documentado, si no hay focos profundos y se resuelven los síntomas",
            note: "Equinocandina alternativa."
          }
        ],
        secondLine: [
          {
            drug: "Fluconazol · transición si cumple criterios",
            dose: "400 mg cada 24 h (aprox. 6 mg/kg), ajustado según susceptibilidad y función renal",
            route: "VO/IV",
            duration: "Al menos 14 días desde el aclaramiento documentado, si no hay focos profundos y se resuelven los síntomas",
            note: "Considerar tras tratamiento inicial y estabilidad, aclaramiento en sangre, fuente controlada y aislamiento susceptible."
          }
        ],
        allergyAlternatives: [],
        notes: "Repite hemocultivos para documentar aclaramiento. Reevalúa catéter y control del foco según origen y situación clínica. Prioriza evaluación ocular y búsqueda de focos profundos según síntomas, persistencia y protocolo local; las recomendaciones de cribado varían.",
        source: "ECMM/ISHAM/ASM 2025, candidiasis · IDSA 2016, candidemia y neutropenia"
      }
    },
    {
      id: "candidemia-neutropenico",
      name: "Candidemia — Neutropénico / Inmunodeprimido",
      context: "Hemato-oncológico, trasplante, neutropenia prolongada. Mayor riesgo de C. krusei, C. glabrata.",
      treatment: {
        firstLine: [
          {
            drug: "Micafungina",
            dose: "100 mg cada 24 h",
            route: "IV",
            duration: "Al menos 14 días desde el aclaramiento documentado, si no hay focos profundos, con recuperación de neutropenia y resolución clínica",
            note: "Equinocandina inicial de referencia en adultos."
          },
          {
            drug: "Anidulafungina",
            dose: "200 mg de carga; luego 100 mg cada 24 h",
            route: "IV",
            duration: "Al menos 14 días desde el aclaramiento documentado, si no hay focos profundos, con recuperación de neutropenia y resolución clínica",
            note: "Equinocandina alternativa."
          }
        ],
        secondLine: [
          {
            drug: "Anfotericina B liposomal",
            dose: "3–5 mg/kg cada 24 h",
            route: "IV",
            duration: "Al menos 14 días desde el aclaramiento documentado, si no hay focos profundos, con recuperación de neutropenia y resolución clínica",
            note: "Alternativa según susceptibilidad, tolerancia y contexto; monitorizar función renal y electrolitos."
          }
        ],
        allergyAlternatives: [],
        notes: "Repite hemocultivos para documentar aclaramiento. Reevalúa catéter y control del foco según origen y situación clínica. Prioriza evaluación ocular y búsqueda de focos profundos según síntomas, persistencia y protocolo local; las recomendaciones de cribado varían.",
        source: "ECMM/ISHAM/ASM 2025, candidiasis · IDSA 2016, candidemia y neutropenia"
      }
    }
  ]
},

// ════════════════════════════════════════════
// ITS
// ════════════════════════════════════════════
{
  id: 'its',
  name: 'Infecciones de Transmisión Sexual (ITS)',
  aliases: ['its', 'gonorrea', 'sifilis', 'clamidia', 'chlamydia', 'gonococia', 'herpes genital', 'vhs', 'ets'],
  category: 'ITS',
  icon: '🩺',
  subtypes: [
    {
      id: "its-gonorrea",
      name: "Gonorrea (Neisseria gonorrhoeae)",
      context: "Uretritis, cervicitis, proctitis, faringitis gonocócica. Resistencia a fluoroquinolonas frecuente.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona",
            dose: "500 mg si pesa menos de 150 kg; 1 g si pesa 150 kg o más",
            route: "IM",
            duration: "Dosis única",
            note: "Si no se descartó clamidia, añadir tratamiento apropiado. En adultos no gestantes: doxiciclina 100 mg VO cada 12 h durante 7 días."
          }
        ],
        secondLine: [
          {
            drug: "Cefixima",
            dose: "800 mg",
            route: "VO",
            duration: "Dosis única",
            note: "Solo si no disponible ceftriaxona IM. Menor eficacia en faringe."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Gentamicina + Azitromicina",
            allergyTo: "cefalosporinas",
            dose: "240 mg IM + 2 g VO",
            route: "IM + VO",
            duration: "Dosis única ambas",
            note: "Alternativa CDC para gonorrea urogenital o rectal. Si la infección es faríngea y hay alergia grave a ceftriaxona, consultar a un especialista."
          }
        ],
        notes: "Para infección faríngea, prueba de curación a los 7–14 días. Reevalúa y trata parejas conforme a salud pública. La OMS 2024 usa 1 g IM en su pauta; aplica el protocolo local y no mezcles esquemas.",
        source: "CDC STI Treatment Guidelines, gonorrea · OMS recomendaciones ITS 2024"
      }
    },
    {
      id: "its-sifilis",
      name: "Sífilis (Treponema pallidum)",
      context: "Primaria (chancro), Secundaria (exantema), Latente (temprana <1año / tardía >1año), Neurosífilis.",
      treatment: {
        firstLine: [
          {
            drug: "Bencilpenicilina benzatina (Primaria/Secundaria/Latente temprana)",
            dose: "2,4 MU",
            route: "IM",
            duration: "Dosis única"
          },
          {
            drug: "Penicilina G benzatina · latente tardía o de duración desconocida",
            dose: "2,4 millones de unidades por semana; total 7,2 millones",
            route: "IM",
            duration: "3 semanas"
          },
          {
            drug: "Penicilina G IV (Neurosífilis)",
            dose: "18-24 MU/día en infusión continua o 3-4 MU c/4h",
            route: "IV",
            duration: "10-14 días",
            note: "Penicilina G cristalina acuosa. Evalúa neurosífilis, sífilis ocular u ótica con el equipo tratante; no usar la presentación benzatina IV."
          }
        ],
        secondLine: [
          {
            drug: "Doxiciclina (Primaria/Secundaria, alergia penicilina)",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "14 días (primaria) / 28 días (latente)"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Doxiciclina",
            allergyTo: "Penicilina",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "14-28 días según estadio",
            note: "⚠️ En embarazo: desensibilización a penicilina. Doxiciclina contraindicada en embarazo."
          }
        ],
        notes: "El seguimiento serológico depende del estadio. En embarazo, si hay alergia, desensibiliza y trata con penicilina. La reacción de Jarisch–Herxheimer no equivale a alergia.",
        source: "CDC · STI Treatment Guidelines, sífilis primaria/secundaria, latente y neurosífilis"
      }
    },
    {
      id: "its-clamidia",
      name: "Clamidia (Chlamydia trachomatis)",
      context: "Uretritis, cervicitis, proctitis, linfogranuloma venéreo (LGV). Frecuente coinfección con gonorrea.",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina · infección no complicada",
            dose: "100 mg cada 12 h",
            route: "VO",
            duration: "7 días",
            note: "Para adolescentes y adultos no gestantes."
          },
          {
            drug: "Doxiciclina · linfogranuloma venéreo",
            dose: "100 mg cada 12 h",
            route: "VO",
            duration: "21 días",
            note: "La pauta de 21 días corresponde a LGV, no a toda infección rectal por clamidia."
          }
        ],
        secondLine: [
          {
            drug: "Azitromicina",
            dose: "1 g",
            route: "VO",
            duration: "Dosis única",
            note: "Menor eficacia que Doxiciclina, especialmente en infección rectal. Usar si adherencia dudosa."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Azitromicina",
            allergyTo: "Doxiciclina (embarazo)",
            dose: "1 g",
            route: "VO",
            duration: "Dosis única",
            note: "En embarazo: Doxiciclina contraindicada → Azitromicina"
          },
          {
            drug: "Amoxicilina",
            allergyTo: "Ambas (embarazo)",
            dose: "500 mg c/8h",
            route: "VO",
            duration: "7 días"
          }
        ],
        notes: "En embarazo, la pauta CDC preferida es azitromicina 1 g VO una vez. Considera prueba de curación a las 4 semanas en embarazo y repetición alrededor de 3 meses. Coordina manejo de parejas.",
        source: "CDC · STI Treatment Guidelines, clamidia y linfogranuloma venéreo"
      }
    },
    {
      id: "its-herpes-genital",
      name: "Herpes Genital (VHS-1 / VHS-2)",
      context: "Vesículas dolorosas genitales/perianales. Primer episodio o recurrente.",
      treatment: {
        firstLine: [
          {
            drug: "Valaciclovir (1er episodio)",
            dose: "1 g c/12h",
            route: "VO",
            duration: "7-10 días"
          },
          {
            drug: "Valaciclovir (recurrente)",
            dose: "500 mg c/12h",
            route: "VO",
            duration: "3 días",
            note: "Iniciar en el pródromo o al primer día de lesiones."
          },
          {
            drug: "Valaciclovir · supresión",
            dose: "500 mg/día",
            route: "VO",
            duration: "Crónico (revisión anual)",
            note: "500 mg/día puede ser menos eficaz si hay ≥10 recurrencias al año; valorar 1 g cada 24 h."
          }
        ],
        secondLine: [
          {
            drug: "Aciclovir · primer episodio",
            dose: "400 mg cada 8 h",
            route: "VO",
            duration: "7–10 días",
            note: "Prolongar si la curación es incompleta."
          },
          {
            drug: "Aciclovir · recurrencia",
            dose: "800 mg cada 12 h por 5 días, o 800 mg cada 8 h por 2 días",
            route: "VO",
            duration: "Según esquema",
            note: "Pauta episódica. Iniciar lo antes posible."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Famciclovir · primer episodio",
            dose: "250 mg cada 8 h",
            route: "VO",
            duration: "7–10 días",
            note: "Opción oral para primer episodio.",
            allergyTo: "Según tolerancia y evaluación"
          }
        ],
        notes: "Si hay enfermedad diseminada, complicación neurológica o necesidad de hospitalización, valorar aciclovir IV y régimen específico; la encefalitis requiere su propia pauta.",
        source: "CDC · STI Treatment Guidelines, herpes genital"
      }
    }
  ]
},

// ════════════════════════════════════════════
// ESPECIALES
// ════════════════════════════════════════════
{
  id: 'tuberculosis',
  name: 'Tuberculosis Pulmonar Activa',
  aliases: ['tuberculosis', 'tb', 'tbc', 'bacilo de koch', 'mycobacterium', 'bk', 'esputo baar', 'isoniazida', 'rifampicina'],
  category: 'Respiratorio',
  icon: '🫁',
  subtypes: [
    {
      id: "tb-fase-intensiva",
      name: "Fase Intensiva (primeros 2 meses) — Esquema HRZE",
      context: "TB pulmonar activa, baciloscopia positiva o cultivo positivo. Sin resistencias conocidas. Pauta convencional de TB sensible en adultos; confirmar susceptibilidad y elegibilidad.",
      treatment: {
        firstLine: [
          {
            drug: "Isoniacida (H) + Rifampicina (R) + Pirazinamida (Z) + Etambutol (E)",
            dose: "H: 5 mg/kg/día (máx 300 mg) · R: 10 mg/kg/día (máx 600 mg) · Z: 25 mg/kg/día · E: 15-20 mg/kg/día",
            route: "VO",
            duration: "2 meses",
            note: "+ Piridoxina (B6) 25-50 mg/día para prevenir neuropatía por isoniacida"
          }
        ],
        secondLine: [
          {
            drug: "Esquemas de presentación fija combinada",
            dose: "Rimstar 4-FDC u otros FDC según peso",
            route: "VO",
            duration: "2 meses",
            note: "Mejoría de adherencia con combinaciones fijas (OMS recomendada)"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Moxifloxacino o Levofloxacino (si intolerancia a isoniacida o pirazinamida)",
            allergyTo: "H o Z",
            dose: "400 mg/día / 750 mg/día",
            route: "VO",
            duration: "Individualizado",
            note: "Modificar esquema con especialista en TB"
          }
        ],
        notes: "Controla toxicidad, interacciones y adherencia según el programa de tuberculosis. OMS también contempla un régimen de cuatro meses para pacientes elegibles con TB pulmonar sensible.",
        source: "OMS 2026 · Tuberculosis, módulo 4, tratamiento de TB sensible"
      }
    },
    {
      id: "tb-fase-consolidacion",
      name: "Fase de Consolidación (meses 3-6) — Esquema HR",
      context: "Continuación tras completar fase intensiva con buena respuesta. Baciloscopia negativa. Pauta convencional de TB sensible en adultos; confirmar susceptibilidad y elegibilidad.",
      treatment: {
        firstLine: [
          {
            drug: "Isoniacida (H) + Rifampicina (R)",
            dose: "H: 5 mg/kg/día (máx 300 mg) · R: 10 mg/kg/día (máx 600 mg)",
            route: "VO",
            duration: "4 meses (total: 6 meses)",
            note: "+ Piridoxina (B6) continuar"
          }
        ],
        secondLine: [
          {
            drug: "Extender a 9 meses (HR × 7 meses)",
            dose: "Igual",
            route: "VO",
            duration: "7 meses",
            note: "Si cavernación persistente, baciloscopia positiva al mes 2, o inmunodepresión"
          },
          {
            drug: "Régimen corto 4 meses (2HRZE/2HRE)",
            dose: "Mismas dosis que fase intensiva",
            route: "VO",
            duration: "4 meses totales",
            note: "WHO 2022: opción válida en TB pulmonar no grave, sin cavernación, sin inmunodepresión — solo adultos. Requiere confirmación de sensibilidad."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Derivar a Unidad TB — TB MDR/XDR",
            allergyTo: "múltiples fármacos o resistencia",
            dose: "Esquemas individualizados (BPaLM, Bedaquilina, Linezolid)",
            route: "VO",
            duration: "6-24 meses según esquema"
          }
        ],
        notes: "Evalúa microbiología y respuesta con el programa de tuberculosis; la persistencia de cultivos positivos requiere reevaluación. OMS también contempla un régimen de cuatro meses para pacientes elegibles con TB pulmonar sensible.",
        source: "OMS 2026 · Tuberculosis, módulo 4, tratamiento de TB sensible"
      }
    },
    {
      id: "tb-mdr-xdr",
      name: "TB resistente · regímenes según susceptibilidad",
      context: "Resistencia confirmada a H+R (MDR-TB) o adicional a fluoroquinolonas (pre-XDR/XDR-TB). Derivar siempre a Unidad de TB. Tratamiento individualizado.",
      treatment: {
        firstLine: [
          {
            drug: "BPaLM: Bedaquilina + Pretomanid + Linezolid + Moxifloxacino",
            dose: "Bedaquilina: 400 mg/día × 2 sem → 200 mg 3×/semana · Pretomanid: 200 mg/día · Linezolid: 600 mg/día · Moxifloxacino: 400 mg/día",
            route: "VO",
            duration: "6 meses",
            note: "Pauta de referencia para pacientes elegibles con MDR/RR-TB. Si se confirma resistencia a fluoroquinolonas, el programa debe reevaluar la composición del régimen; no extrapolar BPaLM a todos los perfiles XDR."
          }
        ],
        secondLine: [
          {
            drug: "BPaL: Bedaquilina + Pretomanid + Linezolid",
            dose: "Sin moxifloxacino si resistencia a fluoroquinolonas confirmada (pre-XDR/XDR-TB)",
            route: "VO",
            duration: "6 meses",
            note: "Linezolid puede reducirse a 300 mg/día si toxicidad hematológica (anemia, trombocitopenia)."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clofazimina + Bedaquilina + Linezolid + Cicloserina",
            allergyTo: "Moxifloxacino / Pretomanid no disponible",
            dose: "Esquemas de rescate individualizados según antibiograma molecular",
            route: "VO",
            duration: "18-24 meses"
          }
        ],
        notes: "Coordina selección y seguimiento con el programa de tuberculosis. La OMS 2026 actualizó la selección de regímenes y contempla alternativas cuando BPaLM no es apropiado. Revisa elegibilidad, pruebas de sensibilidad, interacciones, ECG, hemograma y toxicidad.",
        source: "OMS 2026 · Tuberculosis, módulo 4, TB resistente"
      }
    }
  ]
},

{
  id: 'covid19-grave',
  name: 'COVID-19 Grave / Crítico',
  aliases: ['covid', 'covid19', 'coronavirus', 'sars', 'sars-cov2', 'paxlovid', 'nirmatrelvir', 'remdesivir', 'dexametasona'],
  category: 'Respiratorio',
  icon: '🦠',
  subtypes: [
    {
      id: "covid-antiviral",
      name: "COVID-19 leve o moderado · alto riesgo de progresión",
      context: "Síntomas ≤5-7 días. Factores de riesgo: >65a, inmunodepresión, enfermedad crónica, obesidad. No requiere O₂.",
      treatment: {
        firstLine: [
          {
            drug: "Nirmatrelvir/ritonavir · TFGe ≥60 mL/min",
            dose: "300/100 mg cada 12 h",
            route: "VO",
            duration: "5 días",
            note: "Iniciar dentro de 5 días de síntomas. Revisar interacciones y función hepática."
          },
          {
            drug: "Nirmatrelvir/ritonavir · TFGe 30 a menos de 60 mL/min",
            dose: "150/100 mg cada 12 h",
            route: "VO",
            duration: "5 días",
            note: "Etiquetado FDA 2026. Verificar presentación y autorización local."
          },
          {
            drug: "Nirmatrelvir/ritonavir · TFGe <30 mL/min, incluida hemodiálisis",
            dose: "Día 1: 300/100 mg una vez. Días 2–5: 150/100 mg cada 24 h",
            route: "VO",
            duration: "5 días",
            note: "Etiquetado FDA 2026. En días de hemodiálisis, administrar después de la sesión. Verificar protocolo y autorización local."
          },
          {
            drug: "Remdesivir",
            dose: "200 mg el día 1; luego 100 mg cada 24 h los días 2 y 3",
            route: "IV",
            duration: "3 días",
            note: "Alternativa ambulatoria de alto riesgo; iniciar dentro de 7 días de síntomas."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Revisa de forma individual todas las interacciones de ritonavir antes de iniciar. Si no pueden manejarse, valora una alternativa. No usar la pauta renal estándar sin verificar TFGe.",
        source: "IDSA COVID-19, actualización 2026 · FDA Paxlovid 2026, sección 2.3"
      }
    },
    {
      id: "covid-inmunomodulador",
      name: "Hospitalizado con Hipoxia — Inmunomodulador (requiere O₂)",
      context: "SpO₂ <94% respirando aire ambiente. Hospitalizado. Fase inflamatoria (habitualmente ≥7-10 días de síntomas).",
      treatment: {
        firstLine: [
          {
            drug: "Dexametasona",
            dose: "6 mg/día",
            route: "IV/VO",
            duration: "10 días o hasta alta",
            note: "En hospitalizados con enfermedad grave o crítica e hipoxemia que requiere oxígeno, según evaluación. Si no necesita oxígeno por COVID-19, no usarlo de rutina."
          }
        ],
        secondLine: [
          {
            drug: "+ Baricitinib",
            dose: "4 mg/día",
            route: "VO",
            duration: "14 días",
            note: "Inhibidor JAK1/2. Añadir si progresión rápida con O₂ de alto flujo o VM. ACTT-2 y COV-BARRIER."
          },
          {
            drug: "+ Tocilizumab",
            dose: "8 mg/kg IV (máx 800 mg)",
            route: "IV",
            duration: "Dosis única (repetir en 12-24h si precisa)",
            note: "Anti-IL-6. Si marcadores inflamatorios muy elevados (PCR >75 mg/L, IL-6 alta). No combinar con Baricitinib."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Hidrocortisona",
            allergyTo: "Dexametasona (intolerancia)",
            dose: "200 mg/día infusión continua",
            route: "IV",
            duration: "7 días"
          }
        ],
        notes: "En pacientes seleccionados con oxígeno suplementario sin ventilación invasiva o ECMO, IDSA contempla remdesivir IV durante 5 días. Evalúa indicaciones de otros inmunomoduladores y tromboprofilaxis según el caso.",
        source: "IDSA · COVID-19 tratamiento y manejo, versión vigente 2026"
      }
    }
  ]
},

// ════════════════════════════════════════════
// AMPLIACIÓN
// ════════════════════════════════════════════
{
  id: 'absceso-pulmonar',
  name: 'Absceso Pulmonar',
  aliases: ['absceso pulmonar', 'absceso pulmón', 'absceso pulmonar bacteriano', 'neumonia necrotizante', 'pulmón absceso', 'empiema pleural', 'empiema'],
  category: 'Respiratorio',
  icon: '🫁',
  subtypes: [
    {
      id: "absceso-pulmonar-primario",
      name: "Primario — Sin inmunosupresión (aspiración, anaerobios)",
      context: "Asociado a aspiración, mala higiene dental, alteración de consciencia. Anaerobios orales predominantes.",
      treatment: {
        firstLine: [
          {
            drug: "Ampicilina/sulbactam",
            dose: "3 g cada 6 h",
            route: "IV",
            duration: "Individualizar según drenaje y respuesta clínica y radiológica",
            note: "Referencia en adultos con función renal conservada; individualiza por peso, función renal e interacciones."
          }
        ],
        secondLine: [
          {
            drug: "Amoxicilina/clavulanato",
            dose: "875/125 mg cada 12 h",
            route: "VO",
            duration: "Según respuesta y control del foco",
            note: "Posible transición si está estable, tolera VO y el espectro es adecuado."
          }
        ],
        allergyAlternatives: [],
        notes: "Obtén muestras cuando sea útil, evalúa obstrucción, complicaciones pleurales y origen del absceso. Valora drenaje o broncoscopia si se indica o no responde.",
        source: "ICMR 2025 · Absceso pulmonar · Ministerio de Salud de Malasia, NAG A11 · UCSF IDMP, dosis"
      }
    },
    {
      id: "absceso-pulmonar-secundario",
      name: "Secundario — Inmunosuprimido o riesgo de MDR/S. aureus",
      context: "Inmunodeprimido, postobstructivo, S. aureus (especialmente post-influenza), Klebsiella pneumoniae (alcoholismo).",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina/tazobactam",
            dose: "4,5 g cada 6–8 h según protocolo",
            route: "IV",
            duration: "Individualizar según control del foco y respuesta",
            note: "Opción si existe riesgo de gramnegativos resistentes o contexto nosocomial. Referencia en adultos con función renal conservada; individualiza por peso, función renal e interacciones."
          }
        ],
        secondLine: [
          {
            drug: "Amoxicilina/clavulanato",
            dose: "875/125 mg cada 12 h",
            route: "VO",
            duration: "Según respuesta y control del foco",
            note: "Posible transición si está estable, tolera VO y el espectro es adecuado."
          }
        ],
        allergyAlternatives: [],
        notes: "Obtén muestras cuando sea útil, evalúa obstrucción, complicaciones pleurales y origen del absceso. Valora drenaje o broncoscopia si se indica o no responde.",
        source: "ICMR 2025 · Absceso pulmonar · Ministerio de Salud de Malasia, NAG A11 · UCSF IDMP, dosis"
      }
    }
  ]
},

{
  id: 'prostatitis-aguda',
  name: 'Prostatitis Bacteriana Aguda',
  aliases: ['prostatitis', 'prostata', 'próstata', 'prostatitis aguda', 'prostatitis bacteriana', 'prostate', 'disuria hombre', 'itu hombre fiebre'],
  category: 'Urológico',
  icon: '🫀',
  subtypes: [
    {
      id: "prostatitis-aguda-leve",
      name: "Leve-Moderada — Ambulatoria",
      context: "Síndrome miccional + fiebre + dolor perineal. Sin urosepsis. PSA elevado (no biopsiar hasta resolver).",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino",
            dose: "500 mg c/12h",
            route: "VO",
            duration: "2–4 semanas totales según evolución; IV inicial si precisa",
            note: "Excelente penetración prostática. Primera elección si resistencia local <10%"
          },
          {
            drug: "Levofloxacino",
            dose: "500 mg/día",
            route: "VO",
            duration: "2–4 semanas totales según evolución; IV inicial si precisa"
          }
        ],
        secondLine: [
          {
            drug: "TMP/SMX",
            dose: "160/800 mg c/12h",
            route: "VO",
            duration: "4 semanas",
            note: "Solo si sensible en antibiograma; penetración prostática aceptable"
          },
          {
            drug: "Doxiciclina",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "4 semanas",
            note: "Si Chlamydia trachomatis coinfección sospechada (<35 años)"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Azitromicina",
            allergyTo: "Fluoroquinolonas + TMP/SMX",
            dose: "500 mg/día",
            route: "VO",
            duration: "4 semanas",
            note: "Solo si Chlamydia confirmada; cobertura Gram- insuficiente solo con azitromicina"
          }
        ],
        notes: "Confirma con urocultivo y evita masaje prostático en fase aguda. Selecciona por susceptibilidad; evita fluoroquinolonas empíricas cuando el riesgo de resistencia o contraindicaciones lo desaconsejen. Valora retención, absceso o sepsis y control del foco. Cambia a VO eficaz al estabilizarse.",
        source: "EAU 2026 · Infecciones urológicas, prostatitis bacteriana"
      }
    },
    {
      id: "prostatitis-aguda-grave",
      name: "Grave — Urosepsis o Retención Urinaria",
      context: "Fiebre alta, escalofríos, retención urinaria, signos de sepsis. Ingreso hospitalario obligatorio.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona",
            dose: "2g/día",
            route: "IV",
            duration: "2–4 semanas totales según evolución; IV inicial si precisa",
            note: "Escalada a VO con fluoroquinolona según antibiograma"
          },
          {
            drug: "Ciprofloxacino",
            dose: "400 mg c/12h",
            route: "IV",
            duration: "2–4 semanas totales según evolución; IV inicial si precisa"
          }
        ],
        secondLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4.5g c/6h",
            route: "IV",
            duration: "14 días IV",
            note: "Si factores de riesgo MDR o gram-negativos resistentes"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Aztreonam + Metronidazol",
            allergyTo: "β-lactámicos (alergia severa)",
            dose: "Aztreonam 2g c/8h + Metro 500mg c/8h",
            route: "IV",
            duration: "14 días"
          }
        ],
        notes: "Confirma con urocultivo y evita masaje prostático en fase aguda. Selecciona por susceptibilidad; evita fluoroquinolonas empíricas cuando el riesgo de resistencia o contraindicaciones lo desaconsejen. Valora retención, absceso o sepsis y control del foco. Cambia a VO eficaz al estabilizarse.",
        source: "EAU 2026 · Infecciones urológicas, prostatitis bacteriana"
      }
    }
  ]
},

{
  id: 'fiebre-neutropenica',
  name: 'Fiebre Neutropénica',
  aliases: ['fiebre neutropenica', 'neutropenia', 'neutropénico', 'quimioterapia infeccion', 'oncologia infeccion', 'mascc', 'cisca', 'neutrofilo', 'aplasia febril', 'inmunosupr fiebre'],
  category: 'Oncológico',
  icon: '🧬',
  subtypes: [
    {
      id: "neutropenia-bajo-riesgo",
      name: "Bajo riesgo (MASCC ≥21, neutropenia <7 días esperada)",
      context: "Tumor sólido, neutropenia corta esperada, sin comorbilidades graves, estable hemodinámicamente.",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino + amoxicilina/clavulanato",
            dose: "Ciprofloxacino 750 mg cada 12 h + amoxicilina/clavulanato 875/125 mg cada 12 h",
            route: "VO",
            duration: "Individualizar según foco y evolución",
            note: "Solo en pacientes seleccionados para manejo ambulatorio y sin profilaxis previa con fluoroquinolona. Referencia en adultos con función renal conservada; individualiza por peso, función renal e interacciones."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Administra el tratamiento inicial en el centro asistencial, idealmente en la primera hora. La selección ambulatoria requiere estabilidad, evaluación de riesgo y seguimiento fiable. Si recibió profilaxis con fluoroquinolona, elige un esquema alternativo supervisado; no cambiar a otra fluoroquinolona como monoterapia.",
        source: "ASCO/IDSA 2018, neutropenia febril ambulatoria · Ontario Health 2021, tabla de dosis"
      }
    },
    {
      id: "neutropenia-alto-riesgo",
      name: "Alto riesgo (MASCC <21, neutropenia >7 días, hematológico)",
      context: "Leucemia, linfoma, trasplante de MO. Neutropenia prolongada esperada. Ingreso obligatorio.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4.5g c/6h",
            route: "IV",
            duration: "Según foco, evolución y protocolo de neutropenia"
          },
          {
            drug: "Cefepima",
            dose: "2g c/8h",
            route: "IV",
            duration: "Según foco, evolución y protocolo de neutropenia",
            note: "Alternativa a PipTazo con cobertura anti-Pseudomonas"
          },
          {
            drug: "Meropenem",
            dose: "1g c/8h",
            route: "IV",
            duration: "Según foco, evolución y protocolo de neutropenia",
            note: "Si inestabilidad hemodinámica, riesgo MDR o fallo previo"
          }
        ],
        secondLine: [
          {
            drug: "+ Vancomicina",
            dose: "15-20 mg/kg c/12h",
            route: "IV",
            duration: "Añadir si: bacteriemia por Gram+, mucositis grave, infección catéter, inestabilidad",
            note: "NO empírica rutinaria — solo si indicación específica"
          },
          {
            drug: "+ Micafungina",
            dose: "100 mg/día",
            route: "IV",
            duration: "Si fiebre persiste >96h sin foco",
            note: "Antifúngico empírico en neutropenia prolongada >4 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Aztreonam + Metronidazol + Vancomicina",
            allergyTo: "β-lactámicos (alergia severa)",
            dose: "Aztreonam 2g c/8h + Metro 500mg c/8h + Vanco 15mg/kg c/12h",
            route: "IV",
            duration: "Hasta criterios de resolución"
          }
        ],
        notes: "Obtén hemocultivos y comienza cobertura antipseudomónica IV sin demora. Añade vancomicina u otra cobertura específica solo si hay indicación. Ante fiebre persistente con neutropenia prolongada, reevalúa focos y estrategia diagnóstica y antifúngica; no es automática por cualquier neumonía. La suspensión en casos sin foco se individualiza según evolución y protocolo.",
        source: "AGIHO 2024, publicado 2025 · Fiebre sin foco en adultos neutropénicos"
      }
    }
  ]
},

{
  id: 'osteomielitis',
  name: 'Osteomielitis',
  aliases: ['osteomielitis', 'osteomielítis', 'infección osea', 'infeccion hueso', 'hueso infeccion', 'oseo', 'periostio', 'osteitis', 'espondilodiscitis', 'discitis', 'vertebral'],
  category: 'Osteoarticular',
  icon: '🦴',
  subtypes: [
    {
      id: "osteomielitis-hematogena-adulto",
      name: "Hematógena — Adulto (Vertebral / Espondilodiscitis)",
      context: "S. aureus más frecuente. Inicio insidioso con dolor vertebral + fiebre. RMN columna diagnóstica.",
      treatment: {
        firstLine: [
          {
            drug: "Cloxacilina",
            dose: "2g c/4-6h",
            route: "IV",
            duration: "2-4 sem IV → completar 6 sem total VO",
            note: "MSSA confirmado. La penicilina antiestafilocócica es superior a cefalosporinas para S. aureus sensible"
          },
          {
            drug: "Cefazolina",
            dose: "2g c/8h",
            route: "IV",
            duration: "2-4 sem IV → completar 6 sem total",
            note: "Alternativa a cloxacilina si tolerancia/acceso mejor"
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina",
            dose: "15-20 mg/kg c/12h (objetivo AUC/MIC 400-600)",
            route: "IV",
            duration: "4-6 semanas",
            note: "MRSA confirmado o sospechado"
          },
          {
            drug: "Daptomicina",
            dose: "6-8 mg/kg/día",
            route: "IV",
            duration: "6 semanas",
            note: "Alternativa a vancomicina en MRSA; NO si componente pulmonar"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina",
            allergyTo: "β-lactámicos (MSSA)",
            dose: "600 mg c/8h IV → 300-450mg c/8h VO",
            route: "IV/VO",
            duration: "6 semanas",
            note: "Solo si sensible en antibiograma (verificar inducción de resistencia — test D)"
          }
        ],
        notes: "Valora obtención de cultivo óseo y control del foco. Si hay inestabilidad o sepsis, no demores la terapia empírica. Tras identificación, ajusta a susceptibilidad. En osteomielitis piógena sin implante y con control adecuado, no suele necesitarse más de 6 semanas; los implantes retenidos tienen un enfoque distinto.",
        source: "WikiGuidelines 2022 · Osteomielitis piógena en adultos · UCSF IDMP, dosis en adultos"
      }
    },
    {
      id: "osteomielitis-contigua",
      name: "Por Contigüidad — Post-quirúrgica / Traumática",
      context: "Cirugía ortopédica, fractura abierta, úlcera crónica. Polimicrobiana frecuente.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4.5g c/6h",
            route: "IV",
            duration: "4-6 semanas",
            note: "Cobertura polimicrobiana incluyendo Gram- y anaerobios"
          },
          {
            drug: "Vancomicina + Cefepima",
            dose: "Vanco 15mg/kg c/12h + Cefepima 2g c/8h",
            route: "IV",
            duration: "4-6 semanas",
            note: "Si MRSA riesgo + cobertura Pseudomonas"
          }
        ],
        secondLine: [
          {
            drug: "Meropenem",
            dose: "1g c/8h",
            route: "IV",
            duration: "4-6 semanas",
            note: "Si MDR o ESBL confirmado"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Linezolid + Aztreonam",
            allergyTo: "β-lactámicos (alergia severa, MRSA)",
            dose: "Linezolid 600mg c/12h + Aztreonam 2g c/8h",
            route: "IV/VO",
            duration: "6 semanas"
          }
        ],
        notes: "Valora obtención de cultivo óseo y control del foco. Si hay inestabilidad o sepsis, no demores la terapia empírica. Tras identificación, ajusta a susceptibilidad. En osteomielitis piógena sin implante y con control adecuado, no suele necesitarse más de 6 semanas; los implantes retenidos tienen un enfoque distinto.",
        source: "WikiGuidelines 2022 · Osteomielitis piógena en adultos · UCSF IDMP, dosis en adultos"
      }
    }
  ]
},

{
  id: 'artritis-septica',
  name: 'Artritis Séptica',
  aliases: ['artritis septica', 'artritis bacteriana', 'artritis infecciosa', 'articulacion infeccion', 'sinovitis bacteriana', 'monoartritis febril', 'artrocentesis', 'rodilla inflamada fiebre'],
  category: 'Osteoarticular',
  icon: '🦴',
  subtypes: [
    {
      id: "artritis-septica-adulto",
      name: "Adulto — No Gonocócica",
      context: "S. aureus (50-70%). Inicio agudo: articulación caliente, tumefacta, dolorosa + fiebre. Diagnóstico por artrocentesis urgente.",
      treatment: {
        firstLine: [
          {
            drug: "Cefazolina + ceftriaxona · Gram negativo en tinción y sin riesgo de resistentes",
            dose: "Cefazolina 2 g cada 8 h + ceftriaxona 2 g cada 24 h",
            route: "IV",
            duration: "Habitualmente 1–2 semanas IV y 2–4 semanas VO si evolución favorable",
            note: "Para articulación nativa. El esquema empírico depende de Gram, origen y epidemiología. Ajusta a cultivos y función renal."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Aspira líquido sinovial para microbiología y coordina drenaje. Obtén muestras antes de antibióticos cuando sea posible; en sepsis o shock, inicia sin demoras indebidas.",
        source: "EBJIS SANJO 2023 · UCSF IDMP, dosis en adultos"
      }
    },
    {
      id: "artritis-gonocócica",
      name: "Gonocócica Diseminada (DGI)",
      context: "Adulto joven sexualmente activo. Tríada: poliartritis migratoria → monoartritis + tenosinovitis + lesiones cutáneas.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona",
            dose: "1 g cada 24 h",
            route: "IM/IV",
            duration: "Al menos 7 días en artritis o síndrome artritis-dermatitis",
            note: "Si no se excluyó clamidia, añade pauta apropiada según situación. Tras 24–48 h de mejoría significativa, un cambio a VO requiere susceptibilidad confirmada."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Obtén cultivos y pruebas de sitios expuestos. Valora ingreso inicial, drenaje e infectología. Si hay meningitis o endocarditis gonocócica, usa pauta y duración específicas.",
        source: "CDC · STI Treatment Guidelines, infección gonocócica diseminada"
      }
    }
  ]
},

{
  id: 'infeccion-cateter',
  name: 'Infección de Catéter Venoso Central (CRBSI)',
  aliases: ['cateter', 'cvc', 'crbsi', 'infeccion cateter', 'bacteriemia cateter', 'linea central', 'port', 'reservoir', 'hickman', 'picc', 'via central infeccion'],
  category: 'Vascular / UCI',
  icon: '🩹',
  subtypes: [
    {
      id: "crbsi-sin-complicaciones",
      name: "Sin complicaciones — Bacteriemia por catéter",
      context: "Fiebre + bacteriemia con catéter como foco probable. Sin endocarditis ni tromboflebitis séptica.",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina",
            dose: "15-20 mg/kg c/12h (objetivo AUC 400-600)",
            route: "IV",
            duration: "Según microorganismo, aclaramiento, complicaciones y control del foco",
            note: "Primera línea empírica (cobertura MRSA + SCN). Ajustar por niveles."
          },
          {
            drug: "Daptomicina",
            dose: "6-8 mg/kg/día",
            route: "IV",
            duration: "Según microorganismo, aclaramiento, complicaciones y control del foco",
            note: "Si intolerancia o fallo a vancomicina; excelente para Gram+"
          }
        ],
        secondLine: [
          {
            drug: "Cloxacilina",
            dose: "2g c/4-6h",
            route: "IV",
            duration: "Según microorganismo, aclaramiento, complicaciones y control del foco",
            note: "MSSA confirmado — SIEMPRE desescalar de vancomicina a cloxacilina si MSSA"
          },
          {
            drug: "Cefazolina",
            dose: "2g c/8h",
            route: "IV",
            duration: "Según microorganismo, aclaramiento, complicaciones y control del foco",
            note: "Alternativa a cloxacilina si MSSA"
          }
        ],
        allergyAlternatives: [],
        notes: "Obtén hemocultivos periféricos y del catéter según protocolo. La retirada o salvamento depende de microorganismo, tipo de catéter y gravedad. Para S. aureus, repite hemocultivos y evalúa endocarditis y focos metastásicos antes de clasificar como no complicada.",
        source: "IDSA 2009 · Infecciones relacionadas con catéter · IDSA/ESCMID 2026, bacteriemia por S. aureus · Consenso de vancomicina ASHP/IDSA 2020"
      }
    },
    {
      id: "crbsi-candida",
      name: "Candidemia por Catéter",
      context: "Nutrición parenteral, antibióticos previos, cirugía abdominal, inmunodepresión.",
      treatment: {
        firstLine: [
          {
            drug: "Micafungina",
            dose: "100 mg/día",
            route: "IV",
            duration: "Al menos 14 días desde aclaramiento documentado y resolución clínica si no hay focos profundos",
            note: "Equinocandina de elección. Primera línea en candidemia."
          },
          {
            drug: "Anidulafungina",
            dose: "200 mg día 1 → 100 mg/día",
            route: "IV",
            duration: "Al menos 14 días desde aclaramiento documentado y resolución clínica si no hay focos profundos"
          },
          {
            drug: "Caspofungina",
            dose: "70 mg día 1 → 50 mg/día",
            route: "IV",
            duration: "Al menos 14 días desde aclaramiento documentado y resolución clínica si no hay focos profundos"
          }
        ],
        secondLine: [
          {
            drug: "Fluconazol",
            dose: "800 mg (12 mg/kg) → 400 mg/día",
            route: "IV/VO",
            duration: "14 días",
            note: "Alternativa en casos seleccionados o transición tras estabilidad y aclaramiento si el aislamiento es sensible. Ajustar por función renal."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Voriconazol",
            allergyTo: "Equinocandinas",
            dose: "6 mg/kg c/12h × 2 dosis → 4 mg/kg c/12h",
            route: "IV",
            duration: "14 días",
            note: "Si C. krusei o C. glabrata resistente a fluconazol"
          }
        ],
        notes: "Retira pronto el catéter cuando sea probable el origen y sea seguro hacerlo. Obtén hemocultivos de control. Valora evaluación ocular y focos profundos según síntomas, persistencia y protocolo.",
        source: "ECMM/ISHAM/ASM 2025 · Candidiasis invasiva · IDSA 2016"
      }
    }
  ]
},

{
  id: 'encefalitis-viral',
  name: 'Encefalitis Viral (VHS)',
  aliases: ['encefalitis', 'encefalitis herpes', 'herpes encefalitis', 'vhs encefalitis', 'hsv encefalitis', 'encefalitis viral', 'meningoencefalitis', 'confusion fiebre convulsion', 'aciclovir urgencia'],
  category: 'SNC',
  icon: '🧠',
  subtypes: [
    {
      id: "encefalitis-vhs-adulto",
      name: "Encefalitis Herpética — Adulto (VHS-1)",
      context: "Urgencia neurológica. Fiebre + alteración de consciencia + focalidad temporal (afasia, convulsiones). Mortalidad >70% sin tratamiento.",
      treatment: {
        firstLine: [
          {
            drug: "Aciclovir",
            dose: "10 mg/kg cada 8 h en adultos con función renal conservada",
            route: "IV (perfusión 1h)",
            duration: "14-21 días",
            note: "Ajusta al peso según protocolo y función renal. Inicia ante sospecha sin esperar confirmación."
          }
        ],
        secondLine: [
          {
            drug: "Foscarnet",
            dose: "60 mg/kg c/8h",
            route: "IV",
            duration: "14-21 días",
            note: "Si resistencia a aciclovir (inmunodeprimido, trasplante). Nefrotóxico — hidratación intensiva."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Cidofovir",
            allergyTo: "Aciclovir + Foscarnet",
            dose: "5 mg/kg semanal × 2 → quincenal",
            route: "IV",
            duration: "Individualizado",
            note: "Solo resistencia confirmada. Alta nefrotoxicidad."
          }
        ],
        notes: "Realiza PCR para VHS en LCR cuando sea seguro y neuroimagen según indicación. Si la PCR inicial es negativa y la sospecha sigue alta, reevalúa para repetirla y mantener tratamiento mientras se aclara el diagnóstico. Los corticoides no se indican de rutina para VHS.",
        source: "EAN/ESCMID 2026 · Encefalitis infecciosa en adultos · Guías conjuntas del Reino Unido 2026"
      }
    },
    {
      id: "encefalitis-inmunodeprimido",
      name: "Inmunodeprimido — Cobertura empírica ampliada",
      context: "VIH, trasplante, corticoides crónicos. Ampliar cobertura: CMV, VZV, Toxoplasma, Cryptococcus.",
      treatment: {
        firstLine: [
          {
            drug: "Aciclovir · si se sospecha VHS",
            dose: "10 mg/kg cada 8 h en adultos con función renal conservada",
            route: "IV",
            duration: "14–21 días según diagnóstico y respuesta",
            note: "Ajustar por función renal y peso según protocolo. Los tratamientos para toxoplasmosis o criptococosis dependen del diagnóstico; consultar las fichas específicas."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Prioriza evaluación etiológica y manejo conjunto. No apliques un plazo universal para iniciar antirretrovirales: depende de la infección oportunista y el riesgo de reconstitución inmune.",
        source: "EAN/ESCMID 2026 · NIH, infecciones oportunistas en adultos y adolescentes con VIH"
      }
    }
  ]
},

{
  id: 'colangitis-aguda',
  name: 'Colangitis Aguda',
  aliases: ['colangitis', 'colangitis aguda', 'via biliar', 'colédoco', 'ictericia fiebre dolor', 'charcot triada', 'reynolds penada', 'cepre', 'ercp colangitis', 'obstruccion biliar'],
  category: 'Abdominal',
  icon: '🫘',
  subtypes: [
    {
      id: "colangitis-leve-moderada",
      name: "Grado I-II (Leve-Moderada) — Tokyo",
      context: "Tríada de Charcot: fiebre + ictericia + dolor CSD. Sin disfunción orgánica. Requiere drenaje biliar electivo/urgente.",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "1g/200mg c/8h",
            route: "IV",
            duration: "Habitualmente 4–7 días tras drenaje eficaz según Tokyo; individualizar",
            note: "Buena cobertura enterobacterias y anaerobios biliares"
          },
          {
            drug: "Ceftriaxona + Metronidazol",
            dose: "Ceftriaxona 2g/d + Metro 500mg c/8h",
            route: "IV",
            duration: "Habitualmente 4–7 días tras drenaje eficaz según Tokyo; individualizar"
          }
        ],
        secondLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4.5g c/6h",
            route: "IV",
            duration: "7 días",
            note: "Si factores de riesgo MDR, hospitalización reciente o procedimiento biliar previo"
          },
          {
            drug: "Ertapenem",
            dose: "1g/día",
            route: "IV",
            duration: "7 días",
            note: "Si ESBL o alergia a penicilinas + cefalosporinas"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Ciprofloxacino + Metronidazol",
            allergyTo: "β-lactámicos",
            dose: "Cipro 400mg c/12h + Metro 500mg c/8h",
            route: "IV",
            duration: "7 días",
            note: "Si resistencia local a fluoroquinolonas <10%"
          }
        ],
        notes: "Coordina drenaje biliar temprano, preferentemente endoscópico si es factible. ASGE sugiere descompresión dentro de 48 horas; ante sepsis con indicación de control del foco, prioriza un abordaje más temprano según estabilidad y recursos. Ajusta por cultivos, bacteriemia y control del foco.",
        source: "ASGE 2021, manejo de colangitis · Tokyo Guidelines 2018, duración · SSC 2026"
      }
    },
    {
      id: "colangitis-grave",
      name: "Grado III (Grave) — Pentada de Reynolds + Disfunción orgánica",
      context: "Tríada Charcot + shock + alteración de consciencia. Disfunción de al menos un órgano. Mortalidad >10%.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4.5g c/6h",
            route: "IV",
            duration: "Habitualmente 4–7 días tras drenaje eficaz según Tokyo; individualizar",
            note: "DRENAJE BILIAR EMERGENTE (dentro de las primeras horas)"
          },
          {
            drug: "Meropenem",
            dose: "1g c/8h",
            route: "IV",
            duration: "Habitualmente 4–7 días tras drenaje eficaz según Tokyo; individualizar",
            note: "Si MDR, ESBL confirmado, fallo a PipTazo o shock séptico grave"
          }
        ],
        secondLine: [
          {
            drug: "+ Vancomicina",
            dose: "15 mg/kg c/12h",
            route: "IV",
            duration: "Añadir si riesgo o confirmación Enterococcus VRE"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Aztreonam + Metronidazol",
            allergyTo: "β-lactámicos (alergia severa)",
            dose: "Aztreonam 2g c/8h + Metro 500mg c/8h",
            route: "IV",
            duration: "7-14 días",
            note: "Añadir vancomicina para cobertura Gram+"
          }
        ],
        notes: "Coordina drenaje biliar temprano, preferentemente endoscópico si es factible. ASGE sugiere descompresión dentro de 48 horas; ante sepsis con indicación de control del foco, prioriza un abordaje más temprano según estabilidad y recursos. Ajusta por cultivos, bacteriemia y control del foco.",
        source: "ASGE 2021, manejo de colangitis · Tokyo Guidelines 2018, duración · SSC 2026"
      }
    }
  ]
},

{
  id: 'absceso-hepatico',
  name: 'Absceso Hepático',
  aliases: ['absceso hepatico', 'absceso hepático', 'absceso higado', 'higado absceso', 'ameba higado', 'amebiasis hepatica', 'pyogenic liver', 'klebsiella hepatico'],
  category: 'Abdominal',
  icon: '🫁',
  subtypes: [
    {
      id: "absceso-hepatico-piogeno",
      name: "Piógeno Bacteriano",
      context: "Enterobacterias (E. coli, Klebsiella), anaerobios. Fiebre + hepatomegalia dolorosa + elevación FA/GGT. Diagnóstico por ECO/TC.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + Metronidazol",
            dose: "Ceftriaxona 2g/d + Metronidazol 500mg c/8h",
            route: "IV",
            duration: "Habitualmente varias semanas; individualizar tras control del foco y respuesta",
            note: "Tratamiento estándar. Cambio a Amox-Clav VO si mejoría."
          },
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "1g/200mg c/8h IV → 875/125mg c/12h VO",
            route: "IV/VO",
            duration: "Habitualmente varias semanas; individualizar tras control del foco y respuesta"
          }
        ],
        secondLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4.5g c/6h",
            route: "IV",
            duration: "4-6 semanas",
            note: "Si sepsis, MDR o klebsiella hipervirulenta (Kp hipermucoso)"
          },
          {
            drug: "Meropenem",
            dose: "1g c/8h",
            route: "IV",
            duration: "4-6 semanas",
            note: "Si ESBL, fallo previo o sepsis grave"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Ciprofloxacino + Metronidazol",
            allergyTo: "β-lactámicos",
            dose: "Cipro 400mg c/12h + Metro 500mg c/8h",
            route: "IV",
            duration: "4-6 semanas"
          }
        ],
        notes: "Coordina cultivos y control del foco. La indicación de drenaje depende de características de la colección, tamaño, accesibilidad y evolución. Si hay hallazgos sugestivos de diseminación, evalúa focos a distancia.",
        source: "OMS · AWaRe Antibiotic Book, absceso hepático piógeno · Johns Hopkins ABX Guide"
      }
    },
    {
      id: "absceso-hepatico-amebiano",
      name: "Amebiano (Entamoeba histolytica)",
      context: "Viaje a zona endémica, alcohol. Absceso único derecho. Serología amebiana positiva. NO drenar si <10 cm y sin complicación.",
      treatment: {
        firstLine: [
          {
            drug: "Metronidazol",
            dose: "750 mg c/8h",
            route: "VO/IV",
            duration: "7-10 días",
            note: "Tratamiento tisular (elimina trofozoítos en hígado). Seguir con luminal."
          },
          {
            drug: "Tinidazol",
            dose: "2g/día",
            route: "VO",
            duration: "5 días",
            note: "Alternativa más cómoda que metronidazol. Misma eficacia."
          }
        ],
        secondLine: [
          {
            drug: "Paromomicina · después del tratamiento tisular",
            dose: "25–35 mg/kg/día en 3 dosis",
            route: "VO",
            duration: "7 días",
            note: "Tratamiento luminal después de metronidazol o tinidazol para erradicar la infección intestinal."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Cloroquina",
            allergyTo: "Metronidazol (intolerancia)",
            dose: "1g/d × 2d → 500mg/d × 12-21d",
            route: "VO",
            duration: "14-21 días total",
            note: "Segunda elección si intolerancia a nitroimidazoles. Eficacia inferior."
          }
        ],
        notes: "Diferencia absceso amebiano de piógeno. Valora drenaje si hay riesgo de rotura, diagnóstico incierto o respuesta insuficiente.",
        source: "CDC Yellow Book 2026, amebiasis · Johns Hopkins ABX Guide, absceso hepático"
      }
    }
  ]
}

]; // fin ANTIBIOTIC_DATA_CORE
