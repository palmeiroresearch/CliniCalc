// ============================================
// CLINICALC — GUÍA ANTIBIÓTICA
// ORL: Oído, Nariz, Garganta y Vía Aérea Superior (9)
// Fuentes: IDSA · ESCMID · Sanford Guide 2024 · SEOM
// ============================================

const ANTIBIOTIC_DATA_ORL = [

{
  id: 'faringitis-bacteriana',
  name: 'Faringitis / Amigdalitis Bacteriana',
  aliases: ['faringitis', 'amigdalitis', 'anginas', 'garganta', 'streptococcus garganta', 'strep throat', 'centor', 'fiebre garganta', 'exudado faringeo', 'streptococo beta'],
  category: 'ORL',
  icon: '🦷',
  subtypes: [
    {
      id: "faringitis-leve-moderada",
      name: "Leve-Moderada (Centor / McIsaac 2-3)",
      context: "Exudado amigdalar + fiebre + adenopatías cervicales + ausencia de tos. Streptococcus pyogenes (GAS) es la causa bacteriana más frecuente (15-30% de faringitis).",
      treatment: {
        firstLine: [
          {
            drug: "Penicilina V",
            dose: "500 mg cada 12 h",
            route: "VO",
            duration: "10 días",
            note: "Adultos con estreptococo del grupo A confirmado."
          },
          {
            drug: "Amoxicilina",
            dose: "500 mg cada 12 h o 1 g cada 24 h",
            route: "VO",
            duration: "10 días",
            note: "Alternativa de espectro estrecho."
          }
        ],
        secondLine: [
          {
            drug: "Penicilina G benzatina",
            dose: "1,2 millones de unidades",
            route: "IM",
            duration: "Dosis única",
            note: "Alternativa en adultos si es difícil completar tratamiento oral."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Cefalexina",
            dose: "500 mg cada 12 h",
            route: "VO",
            duration: "10 días",
            note: "Evitar si hubo hipersensibilidad inmediata a penicilina.",
            allergyTo: "Penicilina, según tipo de reacción"
          },
          {
            drug: "Azitromicina",
            dose: "500 mg el día 1; luego 250 mg cada 24 h los días 2–5",
            route: "VO",
            duration: "5 días",
            note: "Considerar la resistencia local a macrólidos.",
            allergyTo: "Penicilina"
          }
        ],
        notes: "Confirma GAS mediante prueba rápida o cultivo cuando esté indicado. Tos, rinorrea y ronquera sugieren infección viral. En recurrencias, reevalúa diagnóstico y posible estado de portador. Trismo, dificultad para manejar secreciones o asimetría marcada requieren valorar complicaciones.",
        source: "CDC · Clinical Guidance for Group A Streptococcal Pharyngitis"
      }
    },
    {
      id: "faringitis-grave-recurrente",
      name: "Grave / Recurrente (Centor 4 o >6 episodios/año)",
      context: "Fiebre alta >39°C, disfagia intensa, exudado purulento bilateral. O amigdalitis recurrente con criterios quirúrgicos.",
      treatment: {
        firstLine: [
          {
            drug: "Penicilina V",
            dose: "500 mg cada 12 h",
            route: "VO",
            duration: "10 días",
            note: "Adultos con estreptococo del grupo A confirmado."
          },
          {
            drug: "Amoxicilina",
            dose: "500 mg cada 12 h o 1 g cada 24 h",
            route: "VO",
            duration: "10 días",
            note: "Alternativa de espectro estrecho."
          }
        ],
        secondLine: [
          {
            drug: "Penicilina G benzatina",
            dose: "1,2 millones de unidades",
            route: "IM",
            duration: "Dosis única",
            note: "Alternativa en adultos si es difícil completar tratamiento oral."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Cefalexina",
            dose: "500 mg cada 12 h",
            route: "VO",
            duration: "10 días",
            note: "Evitar si hubo hipersensibilidad inmediata a penicilina.",
            allergyTo: "Penicilina, según tipo de reacción"
          },
          {
            drug: "Azitromicina",
            dose: "500 mg el día 1; luego 250 mg cada 24 h los días 2–5",
            route: "VO",
            duration: "5 días",
            note: "Considerar la resistencia local a macrólidos.",
            allergyTo: "Penicilina"
          }
        ],
        notes: "Confirma GAS mediante prueba rápida o cultivo cuando esté indicado. Tos, rinorrea y ronquera sugieren infección viral. En recurrencias, reevalúa diagnóstico y posible estado de portador. Trismo, dificultad para manejar secreciones o asimetría marcada requieren valorar complicaciones.",
        source: "CDC · Clinical Guidance for Group A Streptococcal Pharyngitis"
      }
    }
  ]
},

{
  id: 'absceso-periamigdalino',
  name: 'Absceso Periamigdalino',
  aliases: ['absceso periamigdalino', 'periamigdalino', 'absceso amigdala', 'absceso tonsilar', 'trismo', 'disfagia grave', 'voz en patata', 'angina ludwig'],
  category: 'ORL',
  icon: '🦷',
  subtypes: [
    {
      id: "periamigdalino-medico",
      name: "Médico — Celulitis periamigdalina (sin colección)",
      context: "Inflamación periamigdalina sin fluctuación clara. Estadio inicial. Trismo leve. Puerta de entrada para drenaje si no mejora en 24-48h.",
      treatment: {
        firstLine: [
          {
            drug: "Ampicilina/sulbactam",
            dose: "3 g cada 6 h",
            route: "IV",
            duration: "Según control del foco y evolución",
            note: "Referencia en adultos que requieren tratamiento IV. Valorar función renal, peso, microbiología y protocolo local."
          },
          {
            drug: "Amoxicilina/clavulanato",
            dose: "875/125 mg cada 12 h",
            route: "VO",
            duration: "Según respuesta y protocolo local",
            note: "Opción oral si clínicamente apropiada o como transición."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Valora gravedad, vía aérea e hidratación y coordina drenaje con ORL cuando esté indicado. Si hay signos de extensión profunda o compromiso respiratorio, la evaluación es urgente.",
        source: "UCSF IDMP · Peritonsillar Abscess en adultos · UCSF IDMP, dosificación"
      }
    },
    {
      id: "periamigdalino-drenaje",
      name: "Absceso Formado — Drenaje + Antibiótico",
      context: "Fluctuación palpable, desviación de la úvula, voz \"en patata\", trismo marcado. Requiere drenaje (aspiración con aguja o incisión).",
      treatment: {
        firstLine: [
          {
            drug: "Ampicilina/sulbactam",
            dose: "3 g cada 6 h",
            route: "IV",
            duration: "Según control del foco y evolución",
            note: "Referencia en adultos que requieren tratamiento IV. Valorar función renal, peso, microbiología y protocolo local."
          },
          {
            drug: "Amoxicilina/clavulanato",
            dose: "875/125 mg cada 12 h",
            route: "VO",
            duration: "Según respuesta y protocolo local",
            note: "Opción oral si clínicamente apropiada o como transición."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Valora gravedad, vía aérea e hidratación y coordina drenaje con ORL cuando esté indicado. Si hay signos de extensión profunda o compromiso respiratorio, la evaluación es urgente.",
        source: "UCSF IDMP · Peritonsillar Abscess en adultos · UCSF IDMP, dosificación"
      }
    }
  ]
},

{
  id: 'sinusitis-aguda',
  name: 'Sinusitis Bacteriana Aguda',
  aliases: ['sinusitis', 'sinusitis aguda', 'sinusitis bacteriana', 'rinosinusitis', 'sinusitis maxilar', 'sinusitis frontal', 'sinusitis etmoidal', 'dolor facial fiebre', 'moco purulento'],
  category: 'ORL',
  icon: '👃',
  subtypes: [
    {
      id: "sinusitis-leve-moderada",
      name: "Bacteriana no complicada en adultos",
      context: "Síntomas >10 días sin mejoría, o inicio grave (fiebre >39°C + rinorrea purulenta ≥3-4 días), o empeoramiento tras mejoría inicial. S. pneumoniae, H. influenzae y M. catarrhalis.",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "875/125 mg c/12h o 500/125 mg c/8h",
            route: "VO",
            duration: "5-7 días",
            note: "Primera elección. Cobertura H. influenzae β-lactamasa+ y neumococo resistente."
          },
          {
            drug: "Amoxicilina",
            dose: "500 mg c/8h (alta dosis: 1g c/8h en zonas alta resistencia)",
            route: "VO",
            duration: "5-7 días",
            note: "Solo si bajo riesgo de resistencia y sin complicaciones"
          }
        ],
        secondLine: [
          {
            drug: "Doxiciclina",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "5-7 días",
            note: "Si alergia a β-lactámicos o fracaso previo"
          },
          {
            drug: "Cefuroxima axetilo",
            dose: "250-500 mg c/12h",
            route: "VO",
            duration: "5-7 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Levofloxacino",
            allergyTo: "β-lactámicos",
            dose: "500 mg/día",
            route: "VO",
            duration: "5 días",
            note: "Reservar para fracasos o alergia — evitar uso indiscriminado de fluoroquinolonas en sinusitis leve"
          },
          {
            drug: "Doxiciclina",
            allergyTo: "β-lactámicos",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "5-7 días"
          }
        ],
        notes: "AAO-HNSF 2025 recomienda ofrecer observación inicial con seguimiento garantizado. Si se indica antibiótico, amoxicilina con o sin clavulanato durante 5–7 días en la mayoría de adultos. Reevalúa si empeora o no mejora tras 3–5 días.",
        source: "AAO-HNSF · Adult Sinusitis Update 2025, KAS 1, 4 y 5"
      }
    },
    {
      id: "sinusitis-grave-complicada",
      name: "Grave / Complicada (extensión orbital o intracraneal)",
      context: "Edema periorbitario, proptosis, oftalmoplejía, cefalea intensa, alteración de consciencia. Urgencia médico-quirúrgica.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + metronidazol · si se confirma extensión intracraneal compatible",
            dose: "Ceftriaxona 2 g cada 12 h + metronidazol 500 mg cada 8 h",
            route: "IV",
            duration: "Según foco y control; absceso cerebral habitualmente 6–8 semanas",
            note: "Referencia para absceso cerebral comunitario en inmunocompetentes. Extensión orbital sin absceso cerebral tiene otro esquema y duración."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Síntomas orbitarios o neurológicos requieren evaluación urgente e imagen para localizar la complicación. Coordina ORL, oftalmología o neurocirugía según hallazgos.",
        source: "AAO-HNSF 2025 · ESCMID 2024, absceso cerebral · UCSF IDMP, dosis en adultos"
      }
    }
  ]
},

{
  id: 'otitis-media-aguda',
  name: 'Otitis Media Aguda (OMA)',
  aliases: ['otitis media', 'oma', 'otitis media aguda', 'otitis media bacteriana', 'otalgia fiebre', 'oído dolor', 'supuración oído', 'otorrea'],
  category: 'ORL',
  icon: '👂',
  subtypes: [
    {
      id: "oma-sin-factores-riesgo",
      name: "Sin factores de riesgo (>2 años, sin complicaciones)",
      context: "Otalgia aguda + fiebre + abombamiento timpánico. S. pneumoniae, H. influenzae y M. catarrhalis. En >2 años sin factores de riesgo: observación 48-72h si síntomas leves.",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina · adultos",
            dose: "500 mg cada 8 h",
            route: "VO",
            duration: "5–7 días según protocolo",
            note: "Dosis adulta de referencia. Si el caso permite observación, garantiza seguimiento."
          },
          {
            drug: "Amoxicilina · pediatría",
            dose: "80–90 mg/kg/día repartidos cada 12 h",
            route: "VO",
            duration: "Según edad y severidad; 10 días si <2 años o cuadro grave",
            note: "Pauta AAP. Confirma diagnóstico y límites según protocolo pediátrico."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "La observación durante 48–72 horas se puede ofrecer en niños seleccionados con cuadro no grave según edad, lateralidad y seguimiento. Confirma derrame del oído medio y signos compatibles.",
        source: "AAP · Diagnóstico y manejo de OMA · CDC, prescripción pediátrica · Guía hospitalaria para dosis de adulto"
      }
    },
    {
      id: "oma-grave-factores-riesgo",
      name: "Grave / Con factores de riesgo (<2 años, otorrea, bilateral, inmunosupr.)",
      context: "Fiebre alta >39°C, otalgia intensa, <2 años, OMA bilateral, otorrea o inmunosupresión. Tratamiento antibiótico siempre (sin periodo de observación).",
      treatment: {
        firstLine: [
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "Adultos: 875/125 mg cada 12 h como referencia. Pediatría: 90 mg/kg/día de amoxicilina y 6,4 mg/kg/día de clavulanato, divididos cada 12 h.",
            route: "VO",
            duration: "10 días",
            note: "Considerar si exposición reciente a amoxicilina, conjuntivitis purulenta concomitante u otros criterios del protocolo."
          },
          {
            drug: "Ceftriaxona",
            dose: "50 mg/kg/día (máx 1g) IM/IV",
            route: "IM/IV",
            duration: "3 días",
            note: "Si vómitos o no tolera VO. 3 dosis consecutivas en OMA resistente."
          }
        ],
        secondLine: [
          {
            drug: "Ceftriaxona IM × 3 días",
            dose: "50 mg/kg/día (máx 1g)",
            route: "IM",
            duration: "3 días",
            note: "En fracaso de amoxicilina oral — neumococo resistente probable"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina",
            allergyTo: "β-lactámicos",
            dose: "300 mg c/8h",
            route: "VO",
            duration: "10 días",
            note: "No cubre H. influenzae — solo si neumococo confirmado"
          }
        ],
        notes: "Si hay empeoramiento o falta de respuesta, revisa diagnóstico y complicaciones. Dolor y edema retroauricular o desplazamiento del pabellón requieren valorar mastoiditis.",
        source: "AAP · Diagnóstico y manejo de OMA · CDC, prescripción pediátrica"
      }
    }
  ]
},

{
  id: 'otitis-externa',
  name: 'Otitis Externa Aguda',
  aliases: ['otitis externa', 'oido externo', 'oido del nadador', 'otitis nadador', 'conducto auditivo', 'pseudomonas oido', 'otitis maligna', 'otitis necrotizante', 'diabetico oido'],
  category: 'ORL',
  icon: '👂',
  subtypes: [
    {
      id: "otitis-externa-difusa",
      name: "Difusa (Oído del Nadador)",
      context: "Otalgia + prurito + conducto eritematoso y edematoso + otorrea. Pseudomonas aeruginosa y S. aureus más frecuentes. No fiebre ni afectación del cartílago.",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino 0,3% + dexametasona 0,1%",
            dose: "4 gotas en el oído afectado cada 12 h",
            route: "Ótica",
            duration: "7 días",
            note: "Verifica formulación. Si hay perforación conocida o sospechada, selecciona un preparado no ototóxico."
          }
        ],
        secondLine: [
          {
            drug: "Ácido acético 2% (solución de Burow)",
            dose: "3-5 gotas c/6-8h",
            route: "Tópico ótico",
            duration: "7 días",
            note: "Acidifica el conducto — inhibe crecimiento bacteriano. Eficaz en casos leves-moderados sin otorrea purulenta."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Neomicina + Polimixina B + Hidrocortisona",
            allergyTo: "Fluoroquinolonas tópicas",
            dose: "3-4 gotas c/6-8h",
            route: "Tópico ótico",
            duration: "7 días",
            note: "NO usar si sospecha de perforación timpánica (ototóxico)"
          }
        ],
        notes: "En otitis externa difusa no complicada, el tratamiento es tópico. Optimiza la administración si hay edema u obstrucción. Si la infección se extiende fuera del conducto, reevalúa indicación de tratamiento sistémico.",
        source: "AAO-HNSF, otitis externa aguda · FDA, ficha de Ciprodex"
      }
    },
    {
      id: "otitis-externa-maligna",
      name: "Maligna / Necrotizante (Otitis Externa Invasiva)",
      context: "Diabético o inmunosupr. con otalgia intensa + otorrea + tejido de granulación en el conducto. Pseudomonas aeruginosa. Puede extenderse a base del cráneo y nervios craneales.",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino",
            dose: "750 mg c/12h",
            route: "VO",
            duration: "Individualizar; a menudo 6 semanas o más",
            note: "Solo si susceptibilidad y gravedad permiten vía oral. Confirmar cultivo y evaluar extensión con ORL."
          },
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4.5g c/6h",
            route: "IV",
            duration: "4-6 semanas",
            note: "Si grave, extensión a base del cráneo, o fracaso de ciprofloxacino oral"
          }
        ],
        secondLine: [
          {
            drug: "Cefepima + Tobramicina",
            dose: "Cefepima 2g c/8h IV + Tobramicina 5-7mg/kg/d IV",
            route: "IV",
            duration: "6-8 semanas",
            note: "Si resistencia a ciprofloxacino o fracaso previo"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Ceftazidima",
            allergyTo: "Fluoroquinolonas + PipTazo",
            dose: "2g c/8h IV",
            route: "IV",
            duration: "6-8 semanas",
            note: "Cobertura antipseudomonas alternativa"
          }
        ],
        notes: "La otitis externa necrotizante requiere valoración urgente por ORL e infectología. Controla factores predisponentes, obtén microbiología y adapta duración a extensión ósea y respuesta.",
        source: "Guía hospitalaria de otitis externa necrotizante · Standard Treatment Guidelines, adultos, 2024"
      }
    }
  ]
},

{
  id: 'bronquitis-aguda',
  name: 'Bronquitis Aguda',
  aliases: ['bronquitis', 'bronquitis aguda', 'tos aguda', 'tos con flemas', 'tos productiva', 'catarro bronquial', 'traqueobronquitis', 'tos 3 semanas'],
  category: 'ORL',
  icon: '🌬️',
  subtypes: [
    {
      id: "bronquitis-adulto-sano",
      name: "Adulto Inmunocompetente sin Comorbilidades",
      context: "Tos aguda (<3 semanas) con o sin expectoración, en adulto previamente sano, sin criterios de neumonía (sin fiebre alta, sin crepitantes, SatO2 normal). Etiología vírica en >90% de casos.",
      treatment: {
        firstLine: [
          {
            drug: "Tratamiento sintomático — SIN antibiótico",
            dose: "Analgésicos/antipiréticos (paracetamol/ibuprofeno) + hidratación + miel (si tos nocturna)",
            route: "VO",
            duration: "7-14 días (evolución natural)",
            note: "⚠️ Los antibióticos NO reducen la duración ni la gravedad de la bronquitis aguda vírica. Solo reducen el tiempo de tos en 0.5 días con alto coste en efectos adversos y resistencias."
          }
        ],
        secondLine: [
          {
            drug: "Azitromicina",
            dose: "500 mg/día",
            route: "VO",
            duration: "3-5 días",
            note: "SOLO si: sospecha de Mycoplasma o Chlamydophila pneumoniae (tos persistente >3 sem, afebril, sin esputo purulento) O síntomas epidémicos de coqueluche (tos paroxística + estridor)"
          },
          {
            drug: "Doxiciclina",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "5-7 días",
            note: "Si Mycoplasma/Chlamydophila sospechado y contraindicación a macrólidos"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Doxiciclina",
            allergyTo: "Macrólidos",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "5-7 días"
          }
        ],
        notes: "No se recomienda antibiótico rutinario en bronquitis aguda no complicada. Evalúa neumonía si hay signos vitales anormales o hallazgos pulmonares focales. El color del esputo no identifica infección bacteriana.",
        source: "CDC · Outpatient Clinical Care for Adults · NICE NG120"
      }
    },
    {
      id: "bronquitis-epoc-comorbilidades",
      name: "Tos aguda · mayor riesgo de complicaciones",
      context: "Bronquitis aguda en paciente con EPOC, IC, DM, inmunosupresión o edad avanzada. Mayor riesgo de progresión y etiología bacteriana secundaria.",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina · si se decide antibiótico según NICE",
            dose: "200 mg el día 1 y luego 100 mg cada 24 h",
            route: "VO",
            duration: "5 días en total",
            note: "Opción en adultos seleccionados tras evaluación, si no hay contraindicación."
          }
        ],
        secondLine: [
          {
            drug: "Amoxicilina",
            dose: "500 mg cada 8 h",
            route: "VO",
            duration: "5 días",
            note: "Alternativa si se indica antibiótico; usar según situación y guía local."
          }
        ],
        allergyAlternatives: [],
        notes: "Comorbilidad o mayor riesgo justifican reevaluación, no antibioterapia automática. Si es exacerbación de EPOC, usa su ficha. Valora neumonía ante hallazgos compatibles.",
        source: "NICE NG120, tabla 1 · CDC, prescripción ambulatoria"
      }
    }
  ]
},

{
  id: 'epiglotitis-aguda',
  name: 'Epiglotitis Aguda',
  aliases: ['epiglotitis', 'epiglotis', 'stridor adulto', 'disfagia grave rapida', 'vía aérea comprometida', 'haemophilus influenzae', 'supra glottitis', 'supraglotitis'],
  category: 'ORL',
  icon: '🚨',
  subtypes: [
    {
      id: "epiglotitis-adulto",
      name: "Adulto — Presentación Subaguda",
      context: "Adultos: inicio más gradual que en niños. Fiebre + odinofagia intensa + disfagia + babeo. La vía aérea está en riesgo. H. influenzae tipo b (aunque la vacunación la ha reducido), Streptococcus, S. aureus.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona",
            dose: "2g/día",
            route: "IV",
            duration: "7-10 días",
            note: "Primera línea. Cobertura H. influenzae, estreptococos y neumococo."
          },
          {
            drug: "Cefotaxima",
            dose: "2g c/8h",
            route: "IV",
            duration: "7-10 días",
            note: "Alternativa equivalente a ceftriaxona"
          }
        ],
        secondLine: [
          {
            drug: "Ampicilina-Sulbactam",
            dose: "3g c/6h",
            route: "IV",
            duration: "7-10 días",
            note: "Añade cobertura de anaerobios si sospecha de suprainfección"
          },
          {
            drug: "+ Vancomicina",
            dose: "15 mg/kg c/12h",
            route: "IV",
            duration: "Añadir si sospecha S. aureus (adictos IV, post-influenza)",
            note: "Ajustar según hemocultivos"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Levofloxacino",
            allergyTo: "β-lactámicos (alergia severa)",
            dose: "750 mg/día",
            route: "IV",
            duration: "7-10 días"
          }
        ],
        notes: "Urgencia de vía aérea. Evita maniobras que provoquen deterioro y solicita valoración inmediata por un equipo experto en vía aérea. La protección de la vía aérea y la ampliación antimicrobiana dependen de gravedad y hallazgos.",
        source: "Guía hospitalaria de infecciones ORL · MSD Professional, epiglotitis · CDC, Hib para contactos"
      }
    },
    {
      id: "epiglotitis-pediatrica",
      name: "Pediátrica — Urgencia Vía Aérea",
      context: "Niño con vacunación incompleta o no vacunado. Inicio hiperagudo: fiebre alta + estridor + posición en trípode + babeo + ansiedad. Mortalidad alta sin manejo inmediato.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona",
            dose: "50-100 mg/kg/día (máx 2g/día)",
            route: "IV",
            duration: "7-10 días",
            note: "Iniciar TRAS asegurar la vía aérea. Nunca antes."
          },
          {
            drug: "Cefotaxima",
            dose: "200 mg/kg/día c/6h (máx 8g/día)",
            route: "IV",
            duration: "7-10 días"
          }
        ],
        secondLine: [
          {
            drug: "Ampicilina-Sulbactam",
            dose: "200 mg/kg/día c/6h",
            route: "IV",
            duration: "7-10 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Cloranfenicol",
            allergyTo: "β-lactámicos (niños, alergia severa)",
            dose: "50-100 mg/kg/día c/6h",
            route: "IV",
            duration: "7-10 días",
            note: "Solo si no hay alternativa — riesgo anemia aplásica"
          }
        ],
        notes: "Urgencia de vía aérea. Evita maniobras que provoquen deterioro y solicita valoración inmediata por un equipo experto en vía aérea. Minimiza la agitación. Consulta salud pública si se confirma Hib para decidir si corresponde profilaxis de contactos.",
        source: "Guía hospitalaria de infecciones ORL · MSD Professional, epiglotitis · CDC, Hib para contactos"
      }
    }
  ]
},

{
  id: 'angina-ludwig',
  name: 'Angina de Ludwig / Infección Espacio Profundo Cuello',
  aliases: ['angina de ludwig', 'ludwig', 'infeccion cuello profundo', 'espacio submandibular', 'flegmon cuello', 'celulitis cuello', 'absceso parafaringeo', 'absceso retrofaringeo', 'mediastinitis descendente', 'cuello infeccion grave'],
  category: 'ORL',
  icon: '🚨',
  subtypes: [
    {
      id: "ludwig-submandibular",
      name: "Angina de Ludwig (Espacio Submandibular)",
      context: "Celulitis bilateral del piso de la boca y espacio submandibular. Origen dental (2º molar inferior) en 80%. Trismo + disfagia + elevación del suelo de la boca + induración dura sin fluctuación. Riesgo de obstrucción aguda de la vía aérea.",
      treatment: {
        firstLine: [
          {
            drug: "Ampicilina-Sulbactam",
            dose: "3g c/6h",
            route: "IV",
            duration: "Individualizar por extensión, drenaje y evolución",
            note: "Referencia en adultos. Ajustar por función renal y ampliar solo si contexto o microbiología lo requieren."
          },
          {
            drug: "Penicilina G + Metronidazol",
            dose: "Penicilina G 4 MU c/4h + Metronidazol 500mg c/8h",
            route: "IV",
            duration: "14-21 días",
            note: "Alternativa clásica con excelente cobertura anaerobios"
          }
        ],
        secondLine: [
          {
            drug: "Piperacilina-Tazobactam",
            dose: "4.5g c/6h",
            route: "IV",
            duration: "14-21 días",
            note: "Si extensión al mediastino o sepsis severa (mediastinitis descendente necrotizante)"
          },
          {
            drug: "+ Vancomicina",
            dose: "15-20 mg/kg c/12h",
            route: "IV",
            duration: "Añadir si MRSA sospechado o no mejora en 48h"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina + Metronidazol + Aztreonam",
            allergyTo: "β-lactámicos (alergia severa)",
            dose: "Clinda 600mg c/8h + Metro 500mg c/8h + Aztreonam 2g c/8h",
            route: "IV",
            duration: "14-21 días"
          }
        ],
        notes: "Valora vía aérea de inmediato y coordina ORL/cirugía maxilofacial. Obtén muestras y controla el foco dental o colección. Si hay extensión mediastínica o tromboflebitis séptica, requiere evaluación urgente y un plan específico.",
        source: "UCSF IDMP · Infecciones profundas del cuello · NCDC, infecciones odontógenas"
      }
    },
    {
      id: "absceso-espacio-profundo-cuello",
      name: "Otros Espacios Profundos (Parafaríngeo / Retrofaríngeo)",
      context: "Infección de los espacios parafaríngeo o retrofaríngeo. Origen amigdalar, dental o yatrogénico. Fiebre + disfagia + rigidez cervical + abombamiento de la pared faríngea posterior.",
      treatment: {
        firstLine: [
          {
            drug: "Ampicilina-Sulbactam",
            dose: "3g c/6h",
            route: "IV",
            duration: "Individualizar por extensión, drenaje y evolución",
            note: "Referencia en adultos. Ajustar por función renal y ampliar solo si contexto o microbiología lo requieren."
          },
          {
            drug: "Clindamicina + Ceftriaxona",
            dose: "Clinda 600mg c/8h + Ceftriaxona 2g/d",
            route: "IV",
            duration: "14-21 días",
            note: "Cobertura estreptococos + anaerobios + Gram-negativos"
          }
        ],
        secondLine: [
          {
            drug: "Meropenem",
            dose: "1g c/8h",
            route: "IV",
            duration: "14-21 días",
            note: "Si extensión mediastínica o MDR"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina + Aztreonam",
            allergyTo: "β-lactámicos",
            dose: "Clinda 600mg c/8h + Aztreonam 2g c/8h",
            route: "IV",
            duration: "14-21 días"
          }
        ],
        notes: "Valora vía aérea de inmediato y coordina ORL/cirugía maxilofacial. Obtén muestras y controla el foco dental o colección. Si hay extensión mediastínica o tromboflebitis séptica, requiere evaluación urgente y un plan específico.",
        source: "UCSF IDMP · Infecciones profundas del cuello · NCDC, infecciones odontógenas"
      }
    }
  ]
},

{
  id: 'mastoiditis-aguda',
  name: 'Mastoiditis Aguda',
  aliases: ['mastoiditis', 'mastoideo', 'dolor retroauricular', 'desplazamiento pabellon auricular', 'edema retroauricular', 'complicacion otitis', 'mastoides'],
  category: 'ORL',
  icon: '👂',
  subtypes: [
    {
      id: "mastoiditis-sin-complicaciones",
      name: "Sin Complicaciones Intracraneales",
      context: "Complicación de OMA. Dolor y edema retroauricular + desplazamiento del pabellón auricular hacia adelante + fiebre. S. pneumoniae, S. pyogenes, S. aureus, H. influenzae.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona",
            dose: "2g/día (adultos); 50-100 mg/kg/día (niños)",
            route: "IV",
            duration: "Según respuesta y control del foco; individualizar transición oral",
            note: "Referencia; confirmar dosis pediátrica por peso y gravedad. Adaptar espectro a antecedente otológico, microbiología y protocolo."
          },
          {
            drug: "Amoxicilina-Clavulánico",
            dose: "2g/200mg c/8h IV",
            route: "IV",
            duration: "7-14 días IV",
            note: "Alternativa si ceftriaxona no disponible"
          }
        ],
        secondLine: [
          {
            drug: "+ Vancomicina",
            dose: "15-20 mg/kg c/12h",
            route: "IV",
            duration: "Añadir si MRSA sospechado o no mejora"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina",
            allergyTo: "β-lactámicos",
            dose: "600 mg c/8h IV → 300 mg c/8h VO",
            route: "IV/VO",
            duration: "14 días"
          }
        ],
        notes: "Solicita valoración urgente por ORL. Valora imagen y drenaje según absceso, complicaciones o ausencia de respuesta; no todos los pacientes requieren el mismo procedimiento.",
        source: "UCSF IDMP · Mastoiditis pediátrica (principios y criterios) · Guía hospitalaria ORL para dosis de adultos"
      }
    },
    {
      id: "mastoiditis-complicaciones-intracraneales",
      name: "Con Complicaciones Intracraneales (Absceso, Trombosis, Meningitis)",
      context: "Absceso epidural/subdural, meningitis, trombosis del seno sigmoideo o tromboflebitis del seno cavernoso. Alta mortalidad sin tratamiento agresivo urgente.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + Metronidazol + Vancomicina",
            dose: "Ceftriaxona 2g c/12h + Metronidazol 500mg c/8h + Vancomicina 15-20mg/kg c/12h",
            route: "IV",
            duration: "Depende de la complicación; absceso cerebral generalmente 6–8 semanas",
            note: "Cobertura amplia — Gram+, Gram-, anaerobios y MRSA"
          }
        ],
        secondLine: [
          {
            drug: "Meropenem + Vancomicina",
            dose: "Meropenem 2g c/8h + Vancomicina 15-20mg/kg c/12h",
            route: "IV",
            duration: "4-6 semanas",
            note: "Si MDR o fracaso previo"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Levofloxacino + Metronidazol + Vancomicina",
            allergyTo: "β-lactámicos (alergia severa)",
            dose: "Levo 750mg/d + Metro 500mg c/8h + Vanco 15mg/kg c/12h",
            route: "IV",
            duration: "4-6 semanas"
          }
        ],
        notes: "Coordina ORL y neurocirugía para imagen, cultivos y control del foco. No extrapoles tratamiento de absceso cerebral a trombosis venosa aislada o meningitis; la indicación de anticoagulación se individualiza.",
        source: "ESCMID 2024 · Absceso cerebral · UCSF IDMP, dosis en adultos"
      }
    }
  ]
}

]; // fin ANTIBIOTIC_DATA_ORL
