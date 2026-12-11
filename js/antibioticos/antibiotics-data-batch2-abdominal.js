// ============================================
// CLINICALC — GUÍA ANTIBIÓTICA
// Lote 2 — Abdominal / Obstétrico (6)
// Fuentes: AASLD · EASL · ACOG · IDSA · Sanford Guide 2024
// ============================================

const ANTIBIOTIC_DATA_BATCH2_ABDOMINAL = [

{
  id: 'peritonitis-bacteriana-espontanea',
  name: 'Peritonitis Bacteriana Espontánea (PBE)',
  aliases: ['pbe', 'peritonitis espontanea', 'ascitis infectada', 'liquido ascitico infectado', 'spontaneous bacterial peritonitis', 'cirrosis ascitis fiebre'],
  category: 'Abdominal',
  icon: '💧',
  subtypes: [
    {
      id: "pbe-diagnostica",
      name: "Episodio agudo (PMN ≥250 cél/mm³ en líquido ascítico)",
      context: "Paciente cirrótico con ascitis, PMN ≥250/mm³ en paracentesis diagnóstica, sin foco quirúrgico intraabdominal evidente.",
      treatment: {
        firstLine: [
          {
            drug: "Cefotaxima",
            dose: "2 g c/8h",
            route: "IV",
            duration: "5 días"
          },
          {
            drug: "Ceftriaxona",
            dose: "1-2 g/día",
            route: "IV",
            duration: "5 días"
          }
        ],
        secondLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "1 g/200 mg c/8h",
            route: "IV",
            duration: "5-7 días",
            note: "PBE no nosocomial, no grave"
          },
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4,5 g c/8h",
            route: "IV",
            duration: "7 días",
            note: "PBE nosocomial o riesgo de multirresistencia"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Ciprofloxacino",
            allergyTo: "β-lactámicos",
            dose: "400 mg c/12h IV → 500 mg c/12h VO",
            route: "IV/VO",
            duration: "5-7 días",
            note: "Solo si no ha recibido profilaxis previa con quinolonas y baja tasa local de resistencia"
          }
        ],
        notes: "Obtén cultivo de líquido ascítico en frascos de hemocultivo y trata si PMN ≥250/µL. En infección nosocomial o alto riesgo de resistencia adapta el esquema local. Valora albúmina IV 1,5 g/kg el día 1 y 1 g/kg el día 3 según criterios clínicos y renales. Reevalúa si no responde.",
        source: "AASLD 2021 · Ascitis y peritonitis bacteriana espontánea"
      }
    },
    {
      id: "pbe-profilaxis",
      name: "Profilaxis (secundaria indefinida o 1ria en hemorragia digestiva)",
      context: "Antecedente de PBE (profilaxis secundaria indefinida) o cirrótico con hemorragia digestiva alta (profilaxis primaria transitoria).",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino · profilaxis secundaria",
            dose: "500 mg cada 24 h",
            route: "VO",
            duration: "Según indicación y evolución",
            note: "Alternativa si norfloxacino no está disponible. Individualiza por resistencia y contraindicaciones."
          },
          {
            drug: "Ceftriaxona · hemorragia digestiva en cirrosis",
            dose: "1 g cada 24 h",
            route: "IV",
            duration: "Hasta 7 días",
            note: "Profilaxis en el escenario de hemorragia, no tratamiento de peritonitis establecida."
          }
        ],
        secondLine: [],
        notes: "Distingue profilaxis secundaria, hemorragia digestiva e indicación primaria selectiva. Reevalúa necesidad y riesgo de resistencia.",
        source: "AASLD 2021 · Profilaxis de infección en cirrosis · University of Washington, tabla de dosis adaptada",
        allergyAlternatives: []
      }
    }
  ]
},

{
  id: 'diverticulitis-aguda',
  name: 'Diverticulitis Aguda',
  aliases: ['diverticulitis', 'diverticulo inflamado', 'sigmoiditis', 'enfermedad diverticular'],
  category: 'Abdominal',
  icon: '🫘',
  subtypes: [
    {
      id: "diverticulitis-no-complicada",
      name: "No complicada — Ambulatoria",
      context: "Sin absceso, perforación ni peritonitis. Tolera vía oral, sin comorbilidad relevante.",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "875/125 mg c/12h",
            route: "VO",
            duration: "4-7 días",
            note: "Ejemplo si se indica antibiótico. Ajustar por función renal."
          }
        ],
        secondLine: [
          {
            drug: "Ciprofloxacino + Metronidazol",
            dose: "500 mg c/12h + 500 mg c/8h",
            route: "VO",
            duration: "4-7 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Ciprofloxacino + Metronidazol",
            allergyTo: "β-lactámicos",
            dose: "500 mg c/12h + 500 mg c/8h",
            route: "VO",
            duration: "4-7 días"
          }
        ],
        notes: "En pacientes inmunocompetentes con diverticulitis leve no complicada, los antibióticos se usan de forma selectiva. Considera tratamiento si hay fragilidad, inmunosupresión, síntomas refractarios o hallazgos de alto riesgo.",
        source: "AGA 2021 · Actualización de práctica clínica sobre diverticulitis"
      }
    },
    {
      id: "diverticulitis-complicada",
      name: "Complicada — Absceso / Perforación",
      context: "Absceso pericólico, perforación libre o peritonitis generalizada. Requiere hospitalización.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4,5 g c/6-8h",
            route: "IV",
            duration: "En general, hasta 4 días tras control adecuado del foco"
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
            drug: "Meropenem",
            dose: "1 g c/8h",
            route: "IV",
            duration: "4-7 días",
            note: "Sepsis grave, exposición antibiótica reciente o riesgo de multirresistencia"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Aztreonam + Metronidazol",
            allergyTo: "β-lactámicos (alergia severa)",
            dose: "2 g c/8h + 500 mg c/8h",
            route: "IV",
            duration: "4-7 días"
          }
        ],
        notes: "Valora drenaje o cirugía según tamaño, accesibilidad, estabilidad y presencia de peritonitis. Si persiste la infección tras control aparente, reevalúa por complicaciones.",
        source: "WSES 2020 · Diverticulitis aguda · SIS 2024, duración tras control del foco"
      }
    }
  ]
},

{
  id: 'corioamnionitis',
  name: 'Corioamnionitis',
  aliases: ['infeccion intraamniotica', 'fiebre intraparto', 'corioamnionitis clinica'],
  category: 'Obstétrico',
  icon: '🤰',
  subtypes: [
    {
      id: "corioamnionitis-anteparto",
      name: "Diagnóstico anteparto / intraparto",
      context: "Fiebre materna intraparto + taquicardia fetal/materna, leucorrea purulenta o sensibilidad uterina, sin trabajo de parto activo confirmado aún.",
      treatment: {
        firstLine: [
          {
            drug: "Ampicilina + Gentamicina",
            dose: "Ampicilina 2 g cada 6 h + gentamicina 5 mg/kg cada 24 h como opción de dosis diaria",
            route: "IV",
            duration: "Intraparto; reevaluar al terminar el parto"
          }
        ],
        secondLine: [
          {
            drug: "Cefoxitina",
            dose: "2 g c/6h",
            route: "IV",
            duration: "Hasta el parto + 24-48h postparto",
            note: "Monoterapia alternativa"
          },
          {
            drug: "Ampicilina-Sulbactam",
            dose: "3 g c/6h",
            route: "IV",
            duration: "Hasta el parto + 24-48h postparto"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina + Gentamicina",
            allergyTo: "penicilinas",
            dose: "900 mg c/8h + 5 mg/kg/día",
            route: "IV",
            duration: "Hasta el parto + 24-48h postparto"
          }
        ],
        notes: "Tras parto vaginal no se requieren dosis adicionales de rutina. Si cesárea, usar pauta posparto correspondiente. Fiebre persistente, bacteriemia o sepsis requieren reevaluación.",
        source: "ACOG Committee Opinion 712, tabla 1 · ACOG actualización diagnóstica 2024"
      }
    },
    {
      id: "corioamnionitis-cesarea",
      name: "Parto por cesárea",
      context: "Corioamnionitis con resolución de la gestación mediante cesárea.",
      treatment: {
        firstLine: [
          {
            drug: "Clindamicina o metronidazol · cobertura anaerobia junto al esquema intraparto",
            dose: "Clindamicina 900 mg IV o metronidazol 500 mg IV",
            route: "IV",
            duration: "Al menos una dosis adicional; continuar según evolución",
            note: "ACOG añade cobertura anaerobia y una dosis adicional del esquema intraparto tras cesárea."
          }
        ],
        notes: "La duración posterior depende de fiebre, bacteriemia y evolución. Distingue esta pauta de la endometritis establecida.",
        source: "ACOG Committee Opinion 712, tabla 1 · ACOG actualización diagnóstica 2024"
      }
    }
  ]
},

{
  id: 'endometritis-postparto',
  name: 'Endometritis Postparto',
  aliases: ['endometritis puerperal', 'infeccion puerperal', 'fiebre puerperal'],
  category: 'Obstétrico',
  icon: '🤰',
  subtypes: [
    {
      id: "endometritis-vaginal",
      name: "Post-parto vaginal",
      context: "Fiebre puerperal, útero subinvolucionado y doloroso, loquios fétidos tras parto vaginal.",
      treatment: {
        firstLine: [
          {
            drug: "Clindamicina + gentamicina",
            dose: "Clindamicina 900 mg cada 8 h + gentamicina 5 mg/kg cada 24 h como referencia",
            route: "IV",
            duration: "Hasta resolución clínica y al menos 24–48 h sin signos, según protocolo",
            note: "Monitoriza gentamicina y ajusta a función renal."
          }
        ],
        secondLine: [
          {
            drug: "Clindamicina + Gentamicina",
            dose: "900 mg c/8h + 5 mg/kg/día",
            route: "IV",
            duration: "Hasta 24-48h afebril"
          }
        ],
        notes: "Evalúa retención de productos, absceso u otro foco si no mejora. Si hay sepsis, obtén muestras y aborda control del foco. La transición oral depende de hallazgos y evolución.",
        source: "OMS · Recomendaciones para prevenir y tratar infecciones maternas periparto · Dosis de referencia obstétrica"
      }
    },
    {
      id: "endometritis-cesarea",
      name: "Post-cesárea",
      context: "Endometritis tras cesárea — mayor riesgo, requiere cobertura anaerobia obligada.",
      treatment: {
        firstLine: [
          {
            drug: "Clindamicina + gentamicina",
            dose: "Clindamicina 900 mg cada 8 h + gentamicina 5 mg/kg cada 24 h como referencia",
            route: "IV",
            duration: "Hasta resolución clínica y al menos 24–48 h sin signos, según protocolo",
            note: "Monitoriza gentamicina y ajusta a función renal."
          }
        ],
        secondLine: [
          {
            drug: "Añadir Ampicilina",
            dose: "2 g c/6h",
            route: "IV",
            duration: "Si no hay respuesta a las 48-72h",
            note: "Cobertura de Enterococcus"
          }
        ],
        notes: "Evalúa retención de productos, absceso u otro foco si no mejora. Si hay sepsis, obtén muestras y aborda control del foco. La transición oral depende de hallazgos y evolución.",
        source: "OMS · Recomendaciones para prevenir y tratar infecciones maternas periparto · Dosis de referencia obstétrica"
      }
    }
  ]
},

{
  id: 'aborto-septico',
  name: 'Aborto Séptico',
  aliases: ['aborto infectado', 'aborto complicado infeccion', 'sepsis obstetrica'],
  category: 'Obstétrico',
  icon: '🤰',
  subtypes: [
    {
      id: "aborto-septico-sin-shock",
      name: "Sin shock séptico",
      context: "Fiebre, sensibilidad uterina y/o restos ovulares infectados tras aborto espontáneo o provocado, hemodinámicamente estable.",
      treatment: {
        firstLine: [
          {
            drug: "Clindamicina + Gentamicina",
            dose: "900 mg c/8h + 5 mg/kg/día",
            route: "IV",
            duration: "Hasta 24-48h afebril"
          }
        ],
        secondLine: [
          {
            drug: "Ampicilina-Sulbactam",
            dose: "3 g c/6h",
            route: "IV",
            duration: "Hasta 24-48h afebril"
          }
        ],
        notes: "Inicia antibioterapia IV de amplio espectro y coordina con obstetricia el control urgente del foco. Ajusta a cultivos, evolución y hallazgos; reevalúa la duración.",
        source: "OMS · Abortion care guideline y manejo de complicaciones · SSC 2026 si sepsis"
      }
    },
    {
      id: "aborto-septico-con-shock",
      name: "Con shock séptico",
      context: "Aborto séptico con inestabilidad hemodinámica, sospecha de perforación uterina o mionecrosis por Clostridium.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina/tazobactam",
            dose: "4,5 g cada 6 h como referencia en adultos con función renal conservada",
            route: "IV",
            duration: "Individualizar tras control del foco",
            note: "Ejemplo de cobertura amplia según el protocolo local; evita duplicar cobertura sin indicación."
          },
          {
            drug: "Clindamicina + Gentamicina + Ampicilina (triple)",
            dose: "900 mg c/8h + 5 mg/kg/día + 2 g c/6h",
            route: "IV",
            duration: "Individualizar según respuesta"
          }
        ],
        notes: "Urgencia obstétrica. Inicia antibióticos de inmediato y coordina evacuación o intervención urgente para control del foco. Obtén cultivos cuanto antes si no retrasan el tratamiento.",
        source: "SSC 2026 · Manejo de sepsis y control del foco · UCSF IDMP, dosis en adultos"
      }
    }
  ]
},

{
  id: 'absceso-perianal',
  name: 'Absceso Perianal / Perirrectal',
  aliases: ['absceso anal', 'absceso perirrectal', 'fistula perianal infectada'],
  category: 'Abdominal',
  icon: '🩹',
  subtypes: [
    {
      id: "absceso-perianal-simple",
      name: "Simple (tras drenaje quirúrgico)",
      context: "Absceso perianal drenado quirúrgicamente, paciente inmunocompetente, sin celulitis extensa.",
      treatment: {
        firstLine: [
          {
            drug: "Ninguno de rutina",
            dose: "—",
            route: "—",
            duration: "—",
            note: "El drenaje quirúrgico es el tratamiento definitivo; antibiótico no reduce recurrencia en abscesos simples drenados"
          }
        ],
        secondLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "875/125 mg c/12h",
            route: "VO",
            duration: "5-7 días",
            note: "Si celulitis perilesional significativa, signos sistémicos o diabetes"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Ciprofloxacino + Metronidazol",
            allergyTo: "β-lactámicos",
            dose: "500 mg c/12h + 500 mg c/8h",
            route: "VO",
            duration: "5-7 días"
          }
        ],
        notes: "El drenaje es la intervención inicial. Reserva antibióticos para celulitis, manifestaciones sistémicas o inmunosupresión. Necrosis, toxicidad grave o sospecha de Fournier requieren atención quirúrgica urgente.",
        source: "ASCRS 2022 · Absceso anorrectal"
      }
    },
    {
      id: "absceso-perianal-complicado",
      name: "Complicado (inmunosupresión, Crohn, diabetes, celulitis extensa)",
      context: "Absceso perianal en paciente inmunocomprometido, con enfermedad de Crohn, diabetes mal controlada o extensión sistémica.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4,5 g c/6-8h",
            route: "IV",
            duration: "7-10 días",
            note: "Ejemplo IV para enfermedad grave seleccionada, según protocolo y función renal. No todos los abscesos complicados requieren este espectro."
          }
        ],
        secondLine: [
          {
            drug: "Ceftriaxona + Metronidazol",
            dose: "2 g/día + 500 mg c/8h",
            route: "IV",
            duration: "7-10 días"
          }
        ],
        notes: "El drenaje es la intervención inicial. Reserva antibióticos para celulitis, manifestaciones sistémicas o inmunosupresión. Necrosis, toxicidad grave o sospecha de Fournier requieren atención quirúrgica urgente.",
        source: "ASCRS 2022 · Absceso anorrectal"
      }
    }
  ]
}

];
