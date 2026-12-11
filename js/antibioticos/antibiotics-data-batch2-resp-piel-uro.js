// ============================================
// CLINICALC — GUÍA ANTIBIÓTICA
// Lote 2 — Respiratorio / Piel / Urológico / Cardiovascular (6)
// Fuentes: IDSA · ATS · CDC · Sanford Guide 2024
// ============================================

const ANTIBIOTIC_DATA_BATCH2_MISC = [

{
  id: 'neumonia-aspirativa',
  name: 'Neumonía por Aspiración',
  aliases: ['neumonia aspiracion', 'broncoaspiracion', 'aspiration pneumonia', 'neumonitis aspirativa'],
  category: 'Respiratorio',
  icon: '🫁',
  subtypes: [
    {
      id: "aspirativa-comunitaria",
      name: "Comunitaria",
      context: "Aspiración en el domicilio/comunidad (disfagia, alteración de conciencia, ACV, alcoholismo). Tratar como NAC salvo signos de absceso/empiema.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + azitromicina",
            dose: "Ceftriaxona 1–2 g cada 24 h + azitromicina 500 mg cada 24 h",
            route: "IV",
            duration: "Individualizar según gravedad y estabilidad",
            note: "Ejemplo si no hay riesgo de MRSA ni Pseudomonas."
          }
        ],
        secondLine: [
          {
            drug: "Ampicilina/sulbactam · si se sospecha infección con absceso o empiema",
            dose: "3 g cada 6 h",
            route: "IV",
            duration: "Según complicación y control del foco",
            note: "Referencia de betalactámico con actividad anaerobia. Individualizar el esquema completo."
          }
        ],
        allergyAlternatives: [],
        notes: "Distingue neumonitis química, que puede mejorar con soporte sin antibiótico, de neumonía bacteriana. ATS/IDSA no aconseja añadir cobertura anaerobia rutinaria salvo sospecha de absceso pulmonar o empiema.",
        source: "ATS/IDSA NAC 2019, pregunta 10 · ATS NAC 2025",
        firstLineTitle: "Si hay neumonía bacteriana, pauta de referencia de NAC hospitalizada"
      }
    },
    {
      id: "aspirativa-nosocomial",
      name: "Nosocomial / paciente hospitalizado",
      context: "Aspiración en paciente hospitalizado, con disfagia crónica, sonda nasogástrica o ventilación mecánica — mayor riesgo de anaerobios y patógenos nosocomiales.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4,5 g cada 6 h",
            route: "IV",
            duration: "7 días",
            note: "Adaptar a riesgo y susceptibilidad de HAP/VAP. Ajustar si corresponde por función renal y protocolo local."
          }
        ],
        secondLine: [
          {
            drug: "Ceftriaxona + Clindamicina",
            dose: "2 g/día + 600 mg c/8h",
            route: "IV",
            duration: "7 días"
          }
        ],
        notes: "Si hay neumonía bacteriana de origen hospitalario, sigue HAP/VAP y el antibiograma. Valora por separado neumonitis química. Una aspiración por sí sola no exige ampliar cobertura anaerobia.",
        source: "ATS/IDSA NAC 2019, pregunta 10 · ATS/IDSA HAP/VAP 2016"
      }
    }
  ]
},

{
  id: 'empiema-pleural',
  name: 'Empiema Pleural',
  aliases: ['empiema', 'derrame pleural infectado', 'pleuritis purulenta'],
  category: 'Respiratorio',
  icon: '🫁',
  subtypes: [
    {
      id: "empiema-exudativo",
      name: "Fase exudativa / fibrinopurulenta",
      context: "Derrame paraneumónico complicado o empiema en fase temprana — líquido pleural con pH<7,2, glucosa baja o cultivo/Gram positivo.",
      treatment: {
        firstLine: [
          {
            drug: "Ampicilina-Sulbactam",
            dose: "3 g c/6h",
            route: "IV",
            duration: "2-4 semanas (individualizar según drenaje y respuesta)"
          },
          {
            drug: "Ceftriaxona + Metronidazol",
            dose: "2 g/día + 500 mg c/8h",
            route: "IV",
            duration: "2-4 semanas"
          }
        ],
        secondLine: [
          {
            drug: "Alteplasa + DNasa",
            dose: "Alteplasa 10 mg + DNasa 5 mg cada 12 h",
            route: "Intrapleural",
            duration: "3 días",
            note: "BTS contempla el esquema combinado cuando cesa el drenaje y queda colección. Valorar riesgo hemorrágico y protocolo especializado."
          }
        ],
        notes: "Asegura drenaje pleural cuando esté indicado y ajusta antibióticos por origen y cultivos. Si persiste la colección o no hay mejoría, reevalúa el drenaje y la necesidad de cirugía.",
        source: "BTS Pleural Disease 2023, infección pleural · UCSF IDMP, dosis de antibióticos en adultos",
        secondLineTitle: "Si persiste colección pese al drenaje inicial"
      }
    },
    {
      id: "empiema-organizado",
      name: "Fase organizada (loculado / crónico)",
      context: "Empiema crónico con paquipleuritis o loculación extensa, mala respuesta a drenaje simple.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + metronidazol · ejemplo comunitario antes de disponer de cultivos",
            dose: "Ceftriaxona 2 g cada 24 h + metronidazol 500 mg cada 8 h",
            route: "IV",
            duration: "Según drenaje, microbiología y respuesta",
            note: "Dosis de referencia; individualizar si origen hospitalario o riesgo de patógenos resistentes."
          }
        ],
        notes: "Asegura drenaje pleural cuando esté indicado y ajusta antibióticos por origen y cultivos. Si persiste la colección o no hay mejoría, reevalúa el drenaje y la necesidad de cirugía.",
        source: "BTS Pleural Disease 2023, infección pleural · UCSF IDMP, dosis de antibióticos en adultos",
        secondLineTitle: "Si persiste colección pese al drenaje inicial",
        secondLine: [
          {
            drug: "Alteplasa + DNasa",
            dose: "Alteplasa 10 mg + DNasa 5 mg cada 12 h",
            route: "Intrapleural",
            duration: "3 días",
            note: "BTS contempla el esquema combinado cuando cesa el drenaje y queda colección. Valorar riesgo hemorrágico y protocolo especializado."
          }
        ]
      }
    }
  ]
},

{
  id: 'mordeduras',
  name: 'Mordeduras (Animal / Humana)',
  aliases: ['mordedura de perro', 'mordedura de gato', 'mordedura humana', 'bite wound', 'herida por mordedura'],
  category: 'Piel y Tejidos Blandos',
  icon: '🐕',
  subtypes: [
    {
      id: "mordedura-perro-gato",
      name: "Perro / Gato",
      context: "Herida por mordedura de perro o gato — riesgo de Pasteurella multocida (especialmente gato), Staphylococcus y Streptococcus.",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "875/125 mg c/12h",
            route: "VO",
            duration: "Profilaxis selectiva: 3–5 días; infección establecida: según profundidad y respuesta"
          }
        ],
        secondLine: [
          {
            drug: "Clindamicina + Ciprofloxacino",
            dose: "300 mg c/8h + 500 mg c/12h",
            route: "VO",
            duration: "5-14 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Doxiciclina",
            allergyTo: "β-lactámicos",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "5-14 días"
          }
        ],
        notes: "No suturar heridas de alto riesgo (mano, punción profunda, >8-12h de evolución). Evaluar profilaxis antitetánica y riesgo de rabia según epidemiología local y estado del animal. Reserva profilaxis para lesiones o pacientes de alto riesgo. Infección ósea, articular o tendinosa requiere evaluación y duración específicas.",
        source: "IDSA 2014 · Infecciones de piel y tejidos blandos, mordeduras"
      }
    },
    {
      id: "mordedura-humana",
      name: "Humana",
      context: "Mordedura humana — mayor riesgo de infección que la animal (Eikenella corrodens, anaerobios orales, Staphylococcus, Streptococcus).",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "875/125 mg c/12h",
            route: "VO",
            duration: "Profilaxis selectiva: 3–5 días; infección establecida: según profundidad y respuesta"
          }
        ],
        secondLine: [
          {
            drug: "Clindamicina + Ciprofloxacino (o Levofloxacino)",
            dose: "300 mg c/8h + 500 mg c/12h",
            route: "VO",
            duration: "5-14 días"
          }
        ],
        notes: "Herida \"en puño cerrado\" (fight bite) sobre articulación metacarpofalángica tiene alto riesgo de artritis séptica/tenosinovitis — valorar exploración quirúrgica. Evaluar serologías (VHB, VHC, VIH) según exposición. Reserva profilaxis para lesiones o pacientes de alto riesgo. Infección ósea, articular o tendinosa requiere evaluación y duración específicas.",
        source: "IDSA 2014 · Infecciones de piel y tejidos blandos, mordeduras"
      }
    }
  ]
},

{
  id: 'impetigo-forunculosis',
  name: 'Impétigo / Forunculosis',
  aliases: ['impetigo', 'forunculo', 'antrax cutaneo', 'furuncle', 'infeccion piel superficial estafilococica'],
  category: 'Piel y Tejidos Blandos',
  icon: '🩹',
  subtypes: [
    {
      id: "impetigo",
      name: "Impétigo (no buloso / buloso)",
      context: "Lesiones costrosas melicéricas (no buloso) o ampollas flácidas (buloso), típicamente por Staphylococcus aureus y/o Streptococcus pyogenes.",
      treatment: {
        firstLine: [
          {
            drug: "Mupirocina 2% tópica",
            dose: "Aplicar una capa fina cada 12 h",
            route: "Tópica",
            duration: "5 días",
            note: "De elección si lesiones limitadas y localizadas"
          }
        ],
        secondLine: [
          {
            drug: "Cefalexina",
            dose: "500 mg c/6h",
            route: "VO",
            duration: "7 días",
            note: "Si lesiones extensas o múltiples"
          },
          {
            drug: "Dicloxacilina",
            dose: "500 mg c/6h",
            route: "VO",
            duration: "7 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina",
            allergyTo: "β-lactámicos",
            dose: "300-450 mg c/8h",
            route: "VO",
            duration: "7 días"
          }
        ],
        notes: "Tratamiento tópico en lesiones limitadas. Si hay múltiples lesiones o brote, considera tratamiento oral dirigido según patógeno y susceptibilidad.",
        source: "IDSA 2014 · Infecciones de piel y tejidos blandos, impétigo"
      }
    },
    {
      id: "forunculosis",
      name: "Forúnculo / Ántrax cutáneo",
      context: "Nódulo inflamatorio doloroso centrado en folículo piloso (forúnculo) o conglomerado de varios (ántrax cutáneo/carbunco estafilocócico).",
      treatment: {
        firstLine: [
          {
            drug: "Incisión y drenaje",
            dose: "—",
            route: "—",
            duration: "—",
            note: "Tratamiento definitivo de la mayoría de los abscesos cutáneos simples; antibiótico es adyuvante"
          }
        ],
        secondLine: [
          {
            drug: "Trimetoprim-Sulfametoxazol",
            dose: "160/800 mg c/12h",
            route: "VO",
            duration: "5-7 días",
            note: "Si signos sistémicos, celulitis extensa asociada, inmunosupresión o riesgo de SAMR comunitario"
          },
          {
            drug: "Doxiciclina",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "5-7 días"
          },
          {
            drug: "Cefalexina",
            dose: "500 mg c/6h",
            route: "VO",
            duration: "5-7 días",
            note: "Si bajo riesgo de SAMR / sensibilidad conocida a meticilina"
          }
        ],
        notes: "El drenaje es prioritario si existe colección. Considera antibiótico según signos sistémicos y factores de riesgo. Cultiva recurrencias drenables y valora descolonización en casos seleccionados.",
        source: "IDSA 2014 · Infecciones de piel y tejidos blandos, abscesos recurrentes"
      }
    }
  ]
},

{
  id: 'epididimitis-orquitis',
  name: 'Epididimitis / Orquitis Aguda',
  aliases: ['epididimitis', 'orquitis', 'dolor testicular infeccioso', 'inflamacion epididimo'],
  category: 'Urológico',
  icon: '🩺',
  subtypes: [
    {
      id: "epididimitis-joven",
      name: "Clamidia o gonorrea probable",
      context: "Varón sexualmente activo <35 años con dolor testicular unilateral progresivo — sospechar Neisseria gonorrhoeae / Chlamydia trachomatis.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + Doxiciclina",
            dose: "500 mg IM dosis única (1 g si ≥150 kg) + 100 mg c/12h VO",
            route: "IM + VO",
            duration: "Ceftriaxona dosis única + Doxiciclina 10 días"
          }
        ],
        secondLine: [
          {
            drug: "Ceftriaxona + levofloxacino · riesgo mixto de ITS y microorganismos entéricos",
            dose: "Ceftriaxona 500 mg IM una vez (1 g si ≥150 kg) + levofloxacino 500 mg VO cada 24 h",
            route: "IM + VO",
            duration: "Levofloxacino 10 días",
            note: "Pauta CDC si es probable etiología mixta. Ajusta por función renal y contraindicaciones."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Azitromicina",
            allergyTo: "tetraciclinas",
            dose: "1 g VO dosis única",
            route: "VO",
            duration: "Dosis única, además de Ceftriaxona"
          }
        ],
        notes: "Descarta torsión testicular con valoración urgente si el inicio es súbito o el diagnóstico es incierto. Obtén pruebas para ITS, valora parejas y reevalúa si no mejora en 72 h.",
        source: "CDC · STI Treatment Guidelines, epididimitis"
      }
    },
    {
      id: "epididimitis-mayor",
      name: "Microorganismos entéricos exclusivamente",
      context: "Varón >35 años, habitualmente asociado a instrumentación urológica reciente, sondaje o hiperplasia prostática benigna — predominan enterobacterias.",
      treatment: {
        firstLine: [
          {
            drug: "Levofloxacino",
            dose: "500 mg/día",
            route: "VO",
            duration: "10 días",
            note: "Monoterapia solo si la etiología entérica es probable y se descartó gonorrea. Ajustar a cultivos y función renal."
          }
        ],
        secondLine: [
          {
            drug: "Ciprofloxacino",
            dose: "500 mg c/12h",
            route: "VO",
            duration: "10 días"
          },
          {
            drug: "Trimetoprim-Sulfametoxazol",
            dose: "160/800 mg c/12h",
            route: "VO",
            duration: "10 días"
          }
        ],
        notes: "La edad por sí sola no establece la etiología. Si hay riesgo mixto de ITS y gramnegativos entéricos, usa la pauta correspondiente.",
        source: "CDC · STI Treatment Guidelines, epididimitis"
      }
    }
  ]
},

{
  id: 'mediastinitis',
  name: 'Mediastinitis',
  aliases: ['infeccion mediastino', 'mediastinitis postesternotomia', 'mediastinitis necrotizante descendente'],
  category: 'Cardiovascular',
  icon: '🫀',
  subtypes: [
    {
      id: "mediastinitis-postesternotomia",
      name: "Post-esternotomía (cirugía cardíaca)",
      context: "Fiebre, dehiscencia esternal o secreción purulenta tras cirugía cardíaca con esternotomía media.",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina + piperacilina/tazobactam",
            dose: "Vancomicina 15–20 mg/kg cada 8–12 h como referencia inicial + piperacilina/tazobactam 4,5 g cada 6–8 h según protocolo",
            route: "IV",
            duration: "Habitualmente 4–6 semanas en infección bacteriana, individualizar",
            note: "Ejemplo de cobertura empírica según gravedad y flora local. Monitorizar exposición y función renal."
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina + Piperacilina-Tazobactam",
            dose: "15-20 mg/kg c/8-12h + 4,5 g c/6-8h",
            route: "IV",
            duration: "4-6 semanas"
          }
        ],
        notes: "Coordina desbridamiento, muestras y estabilización con cirugía. Ajusta al aislamiento y a presencia de osteomielitis o material retenido.",
        source: "Consenso SEICAV/SECTCV/CIBERES 2021 · Mediastinitis posquirúrgica"
      }
    },
    {
      id: "mediastinitis-descendente",
      name: "Descendente necrotizante (odontogénica / esofágica)",
      context: "Extensión de infección profunda del cuello (odontogénica, retrofaríngea) o perforación esofágica hacia el mediastino — polimicrobiana con anaerobios.",
      treatment: {
        firstLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4,5 g c/6h",
            route: "IV",
            duration: "Individualizar según drenaje, extensión y evolución",
            note: "Referencia de cobertura amplia en adultos, según flora y cultivos."
          }
        ],
        secondLine: [
          {
            drug: "Meropenem",
            dose: "1-2 g c/8h",
            route: "IV",
            duration: "3-4 semanas"
          }
        ],
        notes: "Emergencia de control del foco cervical y mediastínico. Coordina equipos quirúrgicos y ajusta antibioterapia a muestras de las colecciones.",
        source: "Guías hospitalarias de infección profunda del cuello y mediastinitis · UCSF IDMP, dosis en adultos"
      }
    }
  ]
}

];
