// ============================================
// CLINICALC — GUÍA ANTIBIÓTICA
// Lote 2 — Neurológico / Oftalmológico (5)
// Fuentes: IDSA · AANS/CNS · EVS Study · Sanford Guide 2024
// ============================================

const ANTIBIOTIC_DATA_BATCH2_NEURO = [

{
  id: 'absceso-cerebral',
  name: 'Absceso Cerebral',
  aliases: ['absceso encefalico', 'absceso intracraneal', 'brain abscess'],
  category: 'SNC',
  icon: '🧠',
  subtypes: [
    {
      id: "absceso-cerebral-otogeno-sinusal",
      name: "Origen otógeno o sinusal",
      context: "Foco contiguo: otitis media/mastoiditis crónica o sinusitis (frontal/etmoidal) complicada.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + metronidazol",
            dose: "Ceftriaxona 2 g cada 12 h + metronidazol 500 mg cada 8 h",
            route: "IV",
            duration: "6–8 semanas en general",
            note: "Pauta comunitaria de referencia en inmunocompetentes. En probable bacteriemia estafilocócica o endocarditis, adaptar cobertura al foco y a cultivos."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Coordina aspiración o escisión cuando sea factible y ajusta a cultivos. La duración depende de drenaje, foco y respuesta clínica. Valora el foco primario, la imagen de seguimiento y el estado inmunitario.",
        source: "ESCMID 2024 · Absceso cerebral, tabla 4 · UCSF IDMP dosificación en adultos"
      }
    },
    {
      id: "absceso-cerebral-hematogeno",
      name: "Origen hematógeno / endocarditis",
      context: "Diseminación hematógena desde endocarditis, cardiopatía congénita cianótica o foco a distancia desconocido.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + metronidazol · si corresponde al origen comunitario",
            dose: "Ceftriaxona 2 g cada 12 h + metronidazol 500 mg cada 8 h",
            route: "IV",
            duration: "6–8 semanas en general",
            note: "Pauta comunitaria de referencia en inmunocompetentes. En probable bacteriemia estafilocócica o endocarditis, adaptar cobertura al foco y a cultivos."
          }
        ],
        notes: "Coordina aspiración o escisión cuando sea factible y ajusta a cultivos. La duración depende de drenaje, foco y respuesta clínica. Evalúa el foco embolígeno, incluida endocarditis.",
        source: "ESCMID 2024 · Absceso cerebral, tabla 4 · UCSF IDMP dosificación en adultos",
        secondLine: [],
        allergyAlternatives: []
      }
    },
    {
      id: "absceso-cerebral-postquirurgico",
      name: "Postquirúrgico / postraumático",
      context: "Absceso tras neurocirugía o traumatismo craneoencefálico penetrante.",
      treatment: {
        firstLine: [
          {
            drug: "Meropenem + vancomicina",
            dose: "Meropenem 2 g cada 8 h + vancomicina 15–20 mg/kg cada 8–12 h como referencia inicial",
            route: "IV",
            duration: "6–8 semanas en general",
            note: "Referencia para función renal conservada. Monitorizar vancomicina y ajustar por función renal y cultivos."
          }
        ],
        secondLine: [
          {
            drug: "Meropenem + linezolid",
            dose: "Meropenem 2 g cada 8 h + linezolid 600 mg cada 12 h",
            route: "IV",
            duration: "6–8 semanas en general",
            note: "Alternativa ESCMID si procede. Vigilar hemograma e interacciones."
          }
        ],
        notes: "Coordina aspiración o escisión cuando sea factible y ajusta a cultivos. La duración depende de drenaje, foco y respuesta clínica. Valora el foco primario, la imagen de seguimiento y el estado inmunitario.",
        source: "ESCMID 2024 · Absceso cerebral, tabla 4 · UCSF IDMP dosificación en adultos",
        allergyAlternatives: []
      }
    }
  ]
},

{
  id: 'espondilodiscitis',
  name: 'Espondilodiscitis / Osteomielitis Vertebral',
  aliases: ['discitis', 'osteomielitis vertebral', 'espondilitis infecciosa', 'infeccion columna'],
  category: 'Osteoarticular',
  icon: '🦴',
  subtypes: [
    {
      id: "espondilodiscitis-nativa",
      name: "Piógena nativa (sin instrumentación)",
      context: "Dolor de espalda persistente + fiebre/RFA elevados + hallazgos en RM, sin material protésico. Idealmente confirmar microbiología (hemocultivos/biopsia) antes de iniciar, salvo sepsis o déficit neurológico.",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina + Ceftriaxona",
            dose: "15-20 mg/kg c/8-12h + 2 g/día",
            route: "IV",
            duration: "6 semanas totales en la mayoría de casos bacterianos"
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina + Ciprofloxacino",
            dose: "15-20 mg/kg c/8-12h + 400 mg c/12h",
            route: "IV",
            duration: "6 semanas"
          }
        ],
        notes: "Si la situación hemodinámica y neurológica es estable, difiere el antibiótico empírico hasta contar con un diagnóstico microbiológico. En sepsis, inestabilidad o deterioro neurológico grave o progresivo, inicia cobertura empírica al tiempo que obtienes muestras.",
        source: "IDSA 2015 · Osteomielitis vertebral nativa, recomendaciones 24–27"
      }
    },
    {
      id: "espondilodiscitis-instrumentada",
      name: "Postquirúrgica / instrumentada",
      context: "Infección de columna con material de osteosíntesis (tornillos, barras, jaulas intersomáticas).",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina + Cefepime",
            dose: "15-20 mg/kg c/8-12h + 2 g c/8h",
            route: "IV",
            duration: "Si se retiene material, usualmente al menos 12 semanas según evaluación especializada"
          }
        ],
        notes: "Distingue infección asociada a implante de espondilodiscitis nativa. Coordina desbridamiento y estrategia de retención o retirada. El régimen activo frente a biopelícula y una posible supresión dependen de patógeno, respuesta y control del foco.",
        source: "Clinical Infectious Diseases 2024 · Diagnosis and Management of Spinal Implant Infections"
      }
    }
  ]
},

{
  id: 'infeccion-derivacion-ventricular',
  name: 'Infección de Derivación Ventricular (VP shunt)',
  aliases: ['infeccion valvula derivacion', 'ventriculitis por derivacion', 'shunt infection', 'infeccion valvula ventriculoperitoneal'],
  category: 'SNC',
  icon: '🧠',
  subtypes: [
    {
      id: "derivacion-precoz",
      name: "Temprana (≤6 meses de la cirugía)",
      context: "Fiebre, signos meníngeos o disfunción de la válvula en el postoperatorio reciente — habitualmente Staphylococcus epidermidis o S. aureus.",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina + Cefepime",
            dose: "15-20 mg/kg c/8-12h + 2 g c/8h",
            route: "IV",
            duration: "Según patógeno y persistencia de cultivos; ajustar tras control del foco",
            note: "Referencia inicial en adultos con función renal conservada. Monitoriza vancomicina. Sustituye cefepima por ceftazidima o meropenem según susceptibilidad local."
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina + Meropenem",
            dose: "15-20 mg/kg c/8-12h + 2 g c/8h",
            route: "IV",
            duration: "10-14 días"
          }
        ],
        notes: "Coordina con neurocirugía la retirada completa de la derivación infectada y drenaje externo, junto con tratamiento IV. Las fechas de retirada y reimplantación, y la duración, dependen del patógeno y los cultivos. La vía intraventricular se considera si la respuesta a tratamiento sistémico es insuficiente.",
        source: "IDSA 2017 · Ventriculitis asociada a atención sanitaria, recomendaciones 37, 55, 58–63 y 70–73"
      }
    },
    {
      id: "derivacion-tardia",
      name: "Tardía (>6 meses de la cirugía)",
      context: "Infección de derivación de instauración más insidiosa, meses o años tras la colocación.",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina + Cefepime",
            dose: "15-20 mg/kg c/8-12h + 2 g c/8h",
            route: "IV",
            duration: "Según patógeno y persistencia de cultivos; ajustar tras control del foco",
            note: "Referencia inicial en adultos con función renal conservada. Monitoriza vancomicina. Sustituye cefepima por ceftazidima o meropenem según susceptibilidad local."
          }
        ],
        notes: "Coordina con neurocirugía la retirada completa de la derivación infectada y drenaje externo, junto con tratamiento IV. Las fechas de retirada y reimplantación, y la duración, dependen del patógeno y los cultivos. La vía intraventricular se considera si la respuesta a tratamiento sistémico es insuficiente.",
        source: "IDSA 2017 · Ventriculitis asociada a atención sanitaria, recomendaciones 37, 55, 58–63 y 70–73"
      }
    }
  ]
},

{
  id: 'endoftalmitis',
  name: 'Endoftalmitis',
  aliases: ['infeccion intraocular', 'endophthalmitis', 'infeccion ojo grave'],
  category: 'Oftalmológico',
  icon: '👁️',
  subtypes: [
    {
      id: "endoftalmitis-postquirurgica",
      name: "Postquirúrgica (post-cataratas, post-intravítrea)",
      context: "Dolor ocular, disminución de agudeza visual e hipopión tras cirugía oftálmica reciente — emergencia oftalmológica.",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina intravítrea + Ceftazidima intravítrea",
            dose: "1 mg/0,1 mL + 2,25 mg/0,1 mL",
            route: "Intravítrea",
            duration: "Dosis inicial; repetir solo según respuesta y evaluación oftalmológica",
            note: "Dosis intravítreas de referencia para administración exclusiva por oftalmología. No confundir con dosis sistémicas o formulaciones comerciales."
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina fortificada + Ceftazidima fortificada tópicas",
            dose: "Colirio fortificado horario",
            route: "Tópica",
            duration: "Hasta mejoría clínica",
            note: "Complemento a la vía intravítrea"
          }
        ],
        notes: "Urgencia oftalmológica. Coordina toma de muestras y antibióticos intravítreos; valorar vitrectomía según agudeza, etiología y evolución.",
        source: "Endophthalmitis Vitrectomy Study · AAO Bacterial Endophthalmitis Preferred Practice Pattern"
      }
    },
    {
      id: "endoftalmitis-endogena",
      name: "Endógena (hematógena)",
      context: "Diseminación hematógena desde bacteriemia/fungemia o endocarditis a uno o ambos ojos.",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina + Ceftazidima IV",
            dose: "15-20 mg/kg c/8-12h + 2 g c/8h",
            route: "IV",
            duration: "Individualizar (habitualmente 2-3 semanas)",
            note: "Asociar inyección intravítrea de Vancomicina + Ceftazidima"
          },
          {
            drug: "Fluconazol sistémico · Candida susceptible",
            dose: "800 mg de carga (12 mg/kg); luego 400–800 mg cada 24 h (6–12 mg/kg/día)",
            route: "IV/VO",
            duration: "Al menos 4–6 semanas según examen oftalmológico",
            note: "Para Candida susceptible. Ajusta por función renal y valora afectación macular o vítrea."
          }
        ],
        notes: "Busca foco sistémico, obtén cultivos y coordina tratamiento oftalmológico. Candida, bacterias y otros hongos requieren regímenes distintos.",
        source: "IDSA 2016 · Candidiasis y endoftalmitis · ECMM/ISHAM/ASM candidiasis 2025",
        secondLine: [
          {
            drug: "Voriconazol intravítreo · adición en Candida con afectación macular o vítrea",
            dose: "100 µg en 0,1 mL",
            route: "Intravítrea",
            duration: "Según oftalmología",
            note: "Exclusivo de oftalmología. Se añade al tratamiento sistémico apropiado."
          }
        ]
      }
    }
  ]
},

{
  id: 'celulitis-orbitaria-periorbitaria',
  name: 'Celulitis Orbitaria / Periorbitaria',
  aliases: ['celulitis preseptal', 'celulitis postseptal', 'infeccion parpado', 'celulitis palpebral'],
  category: 'Oftalmológico',
  icon: '👁️',
  subtypes: [
    {
      id: "celulitis-periorbitaria-preseptal",
      name: "Periorbitaria (preseptal)",
      context: "Edema y eritema palpebral sin proptosis, sin limitación de la motilidad ocular ni dolor con el movimiento — anterior al tabique orbitario.",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "875/125 mg c/12h",
            route: "VO",
            duration: "7-10 días"
          }
        ],
        secondLine: [
          {
            drug: "Clindamicina",
            dose: "300-450 mg c/8h",
            route: "VO",
            duration: "7-10 días",
            note: "Si riesgo de SAMR comunitario"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Trimetoprim-Sulfametoxazol + Amoxicilina",
            allergyTo: "β-lactámicos con reacción no severa",
            dose: "TMP/SMX 160/800 mg cada 12 h + amoxicilina 500 mg cada 8 h, como referencia en adultos",
            route: "VO",
            duration: "7-10 días",
            note: "Considerar cobertura para MRSA solo si hay factores de riesgo. Ajustar a función renal. La combinación aporta cobertura estreptocócica."
          }
        ],
        notes: "Manejo ambulatorio solo si no hay signos orbitarios, hay buen estado general y seguimiento fiable. Dolor con movimientos oculares, proptosis, diplopía o alteración visual requieren evaluación urgente.",
        source: "UCSF IDMP, celulitis preseptal (criterios y cobertura) · IDSA 2014 piel y tejidos blandos · UCSF, dosis en adultos"
      }
    },
    {
      id: "celulitis-orbitaria-postseptal",
      name: "Orbitaria (postseptal) — urgencia",
      context: "Proptosis, oftalmoplejía dolorosa, quemosis y/o disminución de agudeza visual — riesgo de absceso subperióstico, trombosis del seno cavernoso y pérdida visual permanente.",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina + Ceftriaxona + Metronidazol",
            dose: "15-20 mg/kg c/8-12h + 2 g/día + 500 mg c/8h",
            route: "IV",
            duration: "2-3 semanas (completar VO tras mejoría)",
            note: "Pauta de referencia según foco y epidemiología; ante posible extensión intracraneal, aplica la pauta meníngea o de absceso cerebral correspondiente."
          }
        ],
        notes: "Obtén valoración urgente por oftalmología y ORL e imagen apropiada. Valora drenaje según colección, compromiso visual y evolución. Ajusta el espectro a cultivos y extensión.",
        source: "UCSF IDMP, celulitis orbitaria (criterios y cobertura) · ESCMID 2024 para extensión intracraneal"
      }
    }
  ]
}

];
