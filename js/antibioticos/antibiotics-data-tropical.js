// ============================================
// CLINICALC — GUÍA ANTIBIÓTICA
// Tropicales, Zoonosis y Bioterrorismo (11)
// Fuentes: WHO · CDC · IDSA · Sanford Guide 2024 · MSF Guidelines
// ============================================

const ANTIBIOTIC_DATA_TROPICAL = [

{
  id: 'malaria',
  name: 'Paludismo / Malaria',
  aliases: ['malaria', 'paludismo', 'plasmodium', 'plasmodium falciparum', 'plasmodium vivax', 'fiebre terciana', 'fiebre cuartana', 'artesunato', 'cloroquina', 'viajero fiebre', 'frottis sangre'],
  category: 'Tropicales / Importadas',
  icon: '🦟',
  subtypes: [
    {
      id: "malaria-falciparum-no-complicada",
      name: "P. falciparum No Complicada — Zona con Resistencia a Cloroquina",
      context: "Fiebre + escalofríos + sudoración cada 48h + posible ictericia. Gota gruesa + extensión sangre obligatorias. La mayoría de P. falciparum importado es resistente a cloroquina.",
      treatment: {
        firstLine: [
          {
            drug: "Arteméter/lumefantrina 20/120 mg por comprimido",
            dose: "4 comprimidos por dosis: a las 0 y 8 h el día 1, luego dos dosis al día los días 2 y 3",
            route: "VO con alimentos",
            duration: "3 días, 6 dosis",
            note: "Pauta inicial CDC para adultos de ≥35 kg con malaria no complicada. Usa dosificación por peso si pesa menos."
          },
          {
            drug: "Atovacuona/proguanil 250/100 mg por comprimido",
            dose: "4 comprimidos una vez al día",
            route: "VO con alimentos",
            duration: "3 días",
            note: "Alternativa para adultos >40 kg, según contraindicaciones y exposición previa."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Confirma especie y parasitemia y descarta criterios de gravedad. Ajusta a lugar de adquisición y protocolo. La pauta de 3 días para malaria no complicada difiere del esquema oral de continuación tras artesunato IV en la guía CDC de agosto de 2026.",
        source: "CDC · Malaria Treatment Tables, agosto de 2026 · OMS malaria 2026"
      }
    },
    {
      id: "malaria-grave",
      name: "Malaria Grave / Complicada (P. falciparum)",
      context: "Emergencia hospitalaria ante sospecha de malaria con disfunción orgánica u otros criterios de gravedad. CDC incluye parasitemia ≥5%.",
      treatment: {
        firstLine: [
          {
            drug: "Artesunato",
            dose: "2,4 mg/kg a las 0, 12 y 24 h; luego cada 24 h si parasitemia >1% o si no tolera VO",
            route: "IV",
            duration: "Hasta poder completar un esquema oral; CDC limita a 7 días IV totales",
            note: "Pauta CDC. Revalora clínica y parasitemia al menos 4 horas tras la tercera dosis. Para niños de bajo peso verifica el protocolo aplicable: las pautas internacionales difieren."
          }
        ],
        secondLine: [
          {
            drug: "Arteméter/lumefantrina 20/120 mg por comprimido · continuación tras artesunato por P. falciparum",
            dose: "4 comprimidos por dosis en adultos ≥35 kg: primera y segunda separadas por 8 h; después cada 12 h hasta 10 dosis",
            route: "VO con alimentos",
            duration: "5 días, 10 dosis",
            note: "Pauta CDC vigente desde agosto de 2026 para continuación tras artesunato IV. Inicia un curso oral completo con el protocolo local."
          }
        ],
        allergyAlternatives: [],
        notes: "No se recomienda exanguinotransfusión según CDC. Controla la parasitemia y la glucemia, da soporte según disfunción orgánica y vigila semanalmente hemólisis tardía durante 4 semanas desde el inicio del artesunato.",
        source: "CDC · Treatment of Severe Malaria, esquema actualizado en agosto de 2026"
      }
    },
    {
      id: "malaria-vivax-ovale",
      name: "P. vivax / P. ovale (con Hipnozoítos Hepáticos)",
      context: "Trata la infección sanguínea y evalúa por separado la prevención de recaídas. El tratamiento agudo depende de la sensibilidad esperada a cloroquina.",
      treatment: {
        firstLine: [
          {
            drug: "Cloroquina · infección sensible",
            dose: "600 mg base al inicio; 300 mg base a las 6, 24 y 48 h",
            route: "VO",
            duration: "4 dosis",
            note: "Dosis expresadas como base. No extrapolar a zonas con resistencia."
          },
          {
            drug: "Primaquina · prevención de recaídas",
            dose: "30 mg base cada 24 h en adultos; ajustar el total según peso y protocolo",
            route: "VO",
            duration: "14 días como pauta habitual",
            note: "Obtener G6PD cuantitativa antes de usar. Contraindicada en embarazo. Individualizar en lactancia y déficit de G6PD."
          }
        ],
        secondLine: [
          {
            drug: "Arteméter/lumefantrina 20/120 mg por comprimido",
            dose: "4 comprimidos por dosis: a las 0 y 8 h el día 1, luego dos dosis al día los días 2 y 3",
            route: "VO con alimentos",
            duration: "3 días, 6 dosis",
            note: "Opción de tratamiento sanguíneo en malaria adquirida en áreas resistentes a cloroquina. La prevención de recaídas se planifica por separado."
          }
        ],
        allergyAlternatives: [],
        notes: "La cura radical requiere confirmar actividad de G6PD con prueba cuantitativa. Escoge régimen y momento según especie, embarazo, lactancia, peso y guía local.",
        source: "CDC · Malaria Treatment Tables, agosto de 2026 · OMS malaria 2026"
      }
    }
  ]
},

{
  id: 'leptospirosis',
  name: 'Leptospirosis',
  aliases: ['leptospirosis', 'leptospira', 'enfermedad de weil', 'weil', 'ictericia fiebre mialgias', 'contacto agua animales fiebre', 'leptospira interrogans', 'jaundice fever cattle'],
  category: 'Zoonosis',
  icon: '🐀',
  subtypes: [
    {
      id: "leptospirosis-leve",
      name: "Leve (Fase Leptospirémica, <7 días)",
      context: "Fiebre brusca + mialgias (gemelos) + cefalea intensa + conjuntivitis. Exposición a agua dulce/animales. La mayoría se autolimita pero el tratamiento acorta la duración.",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "7 días",
            note: "Primera línea en formas ambulatorias leves. También sirve como profilaxis post-exposición (200 mg semana única)."
          },
          {
            drug: "Amoxicilina",
            dose: "500 mg cada 6 h",
            route: "VO",
            duration: "7 días",
            note: "Alternativa si contraindicación a doxiciclina (embarazo, niños). Similar eficacia en formas leves."
          }
        ],
        secondLine: [
          {
            drug: "Azitromicina",
            dose: "500 mg/día",
            route: "VO",
            duration: "5-7 días",
            note: "Si intolerancia a doxiciclina y amoxicilina. Menor evidencia."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Ampicilina",
            allergyTo: "Doxiciclina (embarazo)",
            dose: "500-750 mg c/6h",
            route: "VO",
            duration: "7 días"
          }
        ],
        notes: "Con sospecha clínica alta, trata sin esperar confirmación y elige pruebas según el tiempo de enfermedad. CDC no establece profilaxis antimicrobiana estándar tras exposición asintomática; la decisión se individualiza.",
        source: "CDC · Clinical Overview of Leptospirosis, junio de 2026"
      }
    },
    {
      id: "leptospirosis-grave",
      name: "Grave — Enfermedad de Weil (Ictericia + IRA + Hemorragia)",
      context: "Ictericia hemorrágica + IRA (nefritis tubulointersticial) + trombocitopenia + hemorragias + uveítis tardía. Mortalidad 5-40%. UCI obligatoria.",
      treatment: {
        firstLine: [
          {
            drug: "Penicilina G",
            dose: "1.5 MU c/6h",
            route: "IV",
            duration: "7 días",
            note: "Estándar clásico en la enfermedad de Weil. Iniciar sin esperar confirmación si sospecha clínica alta."
          },
          {
            drug: "Ceftriaxona",
            dose: "1g/día",
            route: "IV",
            duration: "7 días",
            note: "No inferior a penicilina. Cómodo en monodosis diaria. Primera elección si penicilina no disponible."
          }
        ],
        secondLine: [
          {
            drug: "Ampicilina",
            dose: "1g c/6h",
            route: "IV",
            duration: "7 días",
            note: "Alternativa a penicilina G si no disponible."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Doxiciclina IV",
            allergyTo: "β-lactámicos",
            dose: "100 mg c/12h",
            route: "IV",
            duration: "7 días"
          }
        ],
        notes: "Inicia tratamiento ante sospecha alta y proporciona soporte según la disfunción orgánica. Confirma con pruebas apropiadas al momento clínico.",
        source: "CDC · Clinical Overview of Leptospirosis, junio de 2026"
      }
    }
  ]
},

{
  id: 'enfermedad-lyme',
  name: 'Enfermedad de Lyme (Borreliosis)',
  aliases: ['lyme', 'borrelia', 'enfermedad de lyme', 'borreliosis', 'eritema migratorio', 'garrapata fiebre', 'artritis garrapata', 'neuroborreliosis', 'borrelia burgdorferi', 'tick fever'],
  category: 'Zoonosis',
  icon: '🦟',
  subtypes: [
    {
      id: "lyme-estadio-i",
      name: "Estadio I — Eritema Migratorio Localizado",
      context: "Macular eritematosa expansiva (≥5 cm) con aclaramiento central (\"ojo de buey\") en el lugar de la picadura, días-semanas después. Puede acompañarse de síntomas flu-like. Diagnóstico CLÍNICO — serología puede ser negativa.",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "10 días",
            note: "Primera elección. También activa frente a Anaplasma (coinfección frecuente con la garrapata Ixodes)."
          },
          {
            drug: "Amoxicilina",
            dose: "500 mg c/8h",
            route: "VO",
            duration: "14 días",
            note: "Alternativa preferida en embarazadas y niños <8 años."
          }
        ],
        secondLine: [
          {
            drug: "Cefuroxima axetilo",
            dose: "500 mg c/12h",
            route: "VO",
            duration: "14 días",
            note: "Alternativa si contraindicación a doxiciclina y amoxicilina."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Azitromicina",
            allergyTo: "β-lactámicos + doxiciclina",
            dose: "500 mg/día",
            route: "VO",
            duration: "5-7 días",
            note: "Inferior en eficacia — mayor tasa de recurrencia. Solo si no hay otra alternativa."
          }
        ],
        notes: "Profilaxis post-picadura (garrapata ≥36h enganchada en zona endémica): doxiciclina 200 mg dosis única VO ≤72h post-retirada. El tratamiento del eritema migratorio previene las manifestaciones tardías (artritis, carditis, neurológicas).",
        source: "AAN/ACR/IDSA Lyme 2020, recomendaciones VI–VII · CDC eritema migratorio"
      }
    },
    {
      id: "lyme-estadio-ii-iii",
      name: "Diseminada · pauta según manifestación",
      context: "Semanas-meses post-picadura. Neuroborreliosis: meningitis linfocítica, parálisis facial, radiculopatía. Artritis: monoartritis rodilla migratoria. Carditis: bloqueo AV (a veces completo). Serología ELISA + confirmación Western Blot.",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina · meningitis, radiculoneuritis o neuropatía craneal sin afectación parenquimatosa",
            dose: "100 mg cada 12 h",
            route: "VO",
            duration: "14–21 días",
            note: "La vía oral o IV se elige según manifestación, tolerancia y gravedad. Afectación parenquimatosa del SNC requiere vía IV."
          },
          {
            drug: "Ceftriaxona · neuroborreliosis con indicación IV o carditis grave",
            dose: "2 g cada 24 h",
            route: "IV",
            duration: "14–21 días",
            note: "En carditis grave, hospitalizar y valorar cambio a VO tras mejoría."
          },
          {
            drug: "Doxiciclina · artritis de Lyme inicial",
            dose: "100 mg cada 12 h",
            route: "VO",
            duration: "28 días",
            note: "El esquema de artritis no se aplica a carditis."
          }
        ],
        secondLine: [
          {
            drug: "Amoxicilina · artritis de Lyme inicial",
            dose: "500 mg cada 8 h",
            route: "VO",
            duration: "28 días",
            note: "Alternativa oral."
          }
        ],
        allergyAlternatives: [],
        notes: "Separa artritis, carditis y afectación neurológica al elegir vía y duración. Valora ECG, ingreso y monitorización si hay carditis grave. Los síntomas inespecíficos persistentes sin evidencia de reinfección o fracaso no justifican antibióticos prolongados.",
        source: "AAN/ACR/IDSA Lyme 2020, secciones neurológica, carditis y artritis · CDC"
      }
    }
  ]
},

{
  id: 'rickettsiosis',
  name: 'Rickettsiosis (Fiebre Manchada / Tifus)',
  aliases: ['rickettsia', 'rickettsiosis', 'fiebre manchada', 'fiebre del boton mediterraneo', 'tifus', 'rocky mountain spotted fever', 'exantema garrapata', 'exantema fiebre viaje', 'fiebre petequial'],
  category: 'Zoonosis',
  icon: '🦟',
  subtypes: [
    {
      id: "rickettsiosis-fiebre-manchada",
      name: "Fiebre Manchada (R. rickettsii / R. conorii)",
      context: "Tríada: fiebre + exantema maculopapular (incluyendo palmas y plantas) + antecedente de picadura de garrapata. Eschar negra en punto de inoculación (R. conorii). Trombocitopenia + hiponatremia. INICIAR ANTIBIÓTICO SIN ESPERAR CONFIRMACIÓN.",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina",
            dose: "100 mg c/12h",
            route: "VO/IV",
            duration: "Mínimo 5–7 días y hasta al menos 3 días sin fiebre con mejoría clínica",
            note: "⚠️ PRIMERA LÍNEA ÚNICA — ES UNA EMERGENCIA. No esperar confirmación serológica. El retraso >5 días del diagnóstico multiplica la mortalidad por 3."
          }
        ],
        secondLine: [
          {
            drug: "Cloranfenicol",
            dose: "500 mg c/6h",
            route: "IV/VO",
            duration: "7 días",
            note: "SOLO en embarazadas o niños muy pequeños si doxiciclina contraindicada. La AAP también avala doxiciclina en niños dada la gravedad potencial de la fiebre manchada."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Doxiciclina (usar de todas formas)",
            allergyTo: "Otras alternativas son inferiores",
            dose: "100 mg c/12h IV",
            route: "IV",
            duration: "7 días",
            note: "La doxiciclina es el único tratamiento fiable — incluso en niños el riesgo de la enfermedad supera el riesgo de tinción dental."
          }
        ],
        notes: "Inicia doxiciclina ante sospecha sin esperar serología. La ausencia de exantema o una serología inicial negativa no descartan el diagnóstico. Valora gravedad y soporte.",
        source: "CDC · Clinical Care of Rocky Mountain Spotted Fever"
      }
    },
    {
      id: "rickettsiosis-tifus",
      name: "Fiebre Tifus (R. typhi — Tifus Murino)",
      context: "Exposición a pulgas de ratas. Fiebre + cefalea + exantema maculopapular central (no siempre petequial). Más leve que fiebre manchada. Distribución global (zonas tropicales y portuarias).",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina",
            dose: "100 mg c/12h",
            route: "VO",
            duration: "Habitualmente 7–10 días; mantener al menos 3 días tras ceder la fiebre y hasta mejoría",
            note: "Mismo tratamiento que otras rickettsiosis. Respuesta rápida en 24-48h."
          }
        ],
        secondLine: [
          {
            drug: "Azitromicina",
            dose: "500 mg/día",
            route: "VO",
            duration: "5-7 días",
            note: "Alternativa en embarazo o pediatría. Buena eficacia demostrada en tifus murino."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Cloranfenicol",
            allergyTo: "Doxiciclina + azitromicina",
            dose: "500 mg c/6h",
            route: "VO/IV",
            duration: "7 días"
          }
        ],
        notes: "La duración depende del síndrome. No extrapoles esta pauta de tifus a anaplasmosis o a otras coinfecciones sin revisar su indicación específica.",
        source: "CDC Yellow Book 2026 · Rickettsial Diseases; CDC Clinical Overview of Flea-borne Typhus"
      }
    }
  ]
},

{
  id: 'brucelosis',
  name: 'Brucelosis',
  aliases: ['brucelosis', 'brucella', 'fiebre ondulante', 'fiebre de malta', 'brucella melitensis', 'artritis brucela', 'espondilodiscitis brucela', 'ganado fiebre', 'queso sin pasteurizar fiebre'],
  category: 'Zoonosis',
  icon: '🐄',
  subtypes: [
    {
      id: "brucelosis-no-complicada",
      name: "No Complicada (Sin Focalización Orgánica)",
      context: "Fiebre ondulante + sudoración nocturna + mialgias + hepatoesplenomegalia. Exposición a animales/productos lácteos no pasteurizados. Hemocultivos positivos (gold standard). Diagnóstico también por serología (Rosa de Bengala + SAT).",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina + Rifampicina",
            dose: "Doxiciclina 100 mg c/12h + Rifampicina 600-900 mg/día",
            route: "VO",
            duration: "6 semanas",
            note: "Combinación para especies sensibles en adultos no gestantes. B. abortus RB51 es resistente a rifampicina y requiere otro esquema."
          },
          {
            drug: "Doxiciclina + Gentamicina",
            dose: "Doxiciclina 100 mg c/12h VO + Gentamicina 5 mg/kg/día IM × 7-10 días",
            route: "VO + IM/IV",
            duration: "Doxiciclina 6 semanas + Gentamicina 7-10 días",
            note: "Superior en tasa de curación. Preferible en formas moderadas-graves."
          }
        ],
        secondLine: [
          {
            drug: "TMP/SMX + Rifampicina",
            dose: "TMP/SMX 1DS c/12h + Rifampicina 600 mg/día",
            route: "VO",
            duration: "6 semanas",
            note: "Alternativa si contraindicación a doxiciclina (niños <8a, embarazo 2º-3er trim)."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Ciprofloxacino + Rifampicina",
            allergyTo: "Doxiciclina + TMP/SMX",
            dose: "Cipro 500 mg c/12h + Rifampicina 600 mg/día VO",
            route: "VO",
            duration: "6 semanas",
            note: "Mayor tasa de recaída. Solo si no hay otra alternativa."
          }
        ],
        notes: "Obtén evaluación microbiológica y avisa al laboratorio. Individualiza en embarazo, niñez o focos complicados. Revisa interacciones de rifampicina.",
        source: "CDC · Clinical Overview of Brucellosis · Guía de referencia clínica"
      }
    },
    {
      id: "brucelosis-complicada",
      name: "Complicada (Espondilodiscitis, Endocarditis, Neurobrucelosis)",
      context: "Espondilodiscitis (30% brucelosis focal): lumbalgia + fiebre + RMN con destrucción discal L4-L5. Endocarditis (<2%): alta mortalidad sin cirugía. Neurobrucelosis: meningitis/encefalitis.",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina + cotrimoxazol + rifampicina",
            dose: "Doxiciclina 100 mg cada 12 h + cotrimoxazol 960 mg cada 12 h + rifampicina 300–600 mg cada 24 h",
            route: "VO",
            duration: "Al menos 3–6 meses, individualizar",
            note: "Pauta propuesta por ESC para endocarditis. Confirmar especie, susceptibilidad, interacciones y necesidad de cirugía."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Endocarditis, neurobrucelosis y enfermedad osteoarticular requieren pautas diferenciadas. No extrapolar la pauta cardíaca a todos los focos. Coordina manejo especializado.",
        source: "ESC 2023 · Endocarditis, tabla 11 · CDC brucelosis",
        firstLineTitle: "Pauta dirigida para endocarditis por Brucella"
      }
    }
  ]
},

{
  id: 'fiebre-q',
  name: 'Fiebre Q (Coxiella burnetii)',
  aliases: ['fiebre q', 'coxiella', 'coxiella burnetii', 'fiebre q aguda', 'fiebre q cronica', 'endocarditis coxiella', 'hepatitis atipica fiebre', 'ganadero neumonía'],
  category: 'Zoonosis',
  icon: '🐑',
  subtypes: [
    {
      id: "fiebre-q-aguda",
      name: "Aguda (Hepatitis / Neumonía Atípica)",
      context: "Exposición a ganado (parto ovino/caprino), productos animales, parturientas. Fiebre + cefalea intensa + hepatitis (transaminasas) o neumonía atípica. La mayoría autolimitada — tratar para acortar duración.",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina",
            dose: "100 mg cada 12 h",
            route: "VO",
            duration: "14 días",
            note: "Adultos no gestantes. Iniciar ante sospecha clínica apropiada."
          },
          {
            drug: "Trimetoprim/sulfametoxazol · embarazo",
            dose: "160/800 mg cada 12 h",
            route: "VO",
            duration: "Según evaluación obstétrica; pauta CDC no más allá de 32 semanas de gestación",
            note: "Manejo conjunto y seguimiento por riesgo obstétrico."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Evalúa factores de riesgo de infección persistente, como valvulopatía, prótesis vascular o embarazo, y programa seguimiento clínico y serológico según protocolo.",
        source: "CDC · Clinical Guidance for Q Fever"
      }
    },
    {
      id: "fiebre-q-cronica",
      name: "Crónica (Endocarditis / Infección Vascular)",
      context: "IgG fase I ≥1:800 (>12 meses) ± endocarditis o infección vascular. Endocarditis en valvulopatía previa (hasta 65%). Alta mortalidad sin tratamiento. Puede presentarse años después de la infección aguda.",
      treatment: {
        firstLine: [
          {
            drug: "Doxiciclina + Hidroxicloroquina",
            dose: "Doxiciclina 100 mg c/12h + Hidroxicloroquina 200 mg c/8h (ajustar por niveles)",
            route: "VO",
            duration: "Al menos 18 meses en endocarditis o infección vascular; individualizar por foco y respuesta",
            note: "La hidroxicloroquina alcaliniza el fagolisosoma y potencia la bactericidia de la doxiciclina. Monitorizar niveles de hidroxicloroquina y oftalmología (retinopía). Serología de control c/3 meses."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Confirma el foco persistente con infectología. Revisa interacciones y toxicidad ocular y guía duración por respuesta clínica y serológica. Embarazo con infección persistente requiere manejo especializado.",
        source: "CDC · Clinical Guidance for Q Fever · ESC 2023, endocarditis"
      }
    }
  ]
},

{
  id: 'rabia-pep',
  name: 'Rabia — Profilaxis Post-Exposición (PEP)',
  aliases: ['rabia', 'pep rabia', 'mordedura animal', 'mordedura perro', 'mordedura murcielago', 'profilaxis rabia', 'vacuna rabia', 'inmunoglobulina rabia', 'lyssavirus'],
  category: 'Zoonosis',
  icon: '🐕',
  subtypes: [
    {
      id: "rabia-pep-no-vacunado",
      name: "PEP en No Vacunado Previamente",
      context: "Exposición de riesgo en persona sin vacunación previa completa. Evalúa el tipo de exposición con salud pública.",
      treatment: {
        firstLine: [
          {
            drug: "Lavado inmediato de la herida",
            dose: "Lavado abundante con agua y jabón",
            route: "Tópica",
            duration: "Inmediato",
            note: "Puede añadirse povidona yodada si está disponible."
          },
          {
            drug: "Inmunoglobulina humana antirrábica + vacuna IM · pauta CDC",
            dose: "Inmunoglobulina 20 UI/kg, infiltrando en y alrededor de la herida lo que sea posible; el remanente IM lejos de la vacuna. Vacuna 1 mL por dosis los días 0, 3, 7 y 14",
            route: "Local e IM, en sitios separados",
            duration: "Desde el día 0",
            note: "No usar glúteo para la vacuna. Si la inmunoglobulina se omitió el día 0, puede administrarse hasta el día 7 de la vacunación."
          }
        ],
        secondLine: [
          {
            drug: "Vacuna IM si hay inmunocompromiso · pauta CDC",
            dose: "1 mL por dosis los días 0, 3, 7, 14 y 28, con inmunoglobulina inicial si procede",
            route: "IM",
            duration: "5 dosis",
            note: "Verificar respuesta serológica tras completar el esquema con salud pública."
          }
        ],
        allergyAlternatives: [],
        notes: "La pauta mostrada es la IM de CDC. La evaluación y el esquema aplicable dependen del protocolo nacional. Embarazo no contraindica la profilaxis.",
        source: "CDC · Rabies Post-exposure Prophylaxis Guidance, esquema ACIP"
      }
    },
    {
      id: "rabia-pep-vacunado",
      name: "PEP en Vacunado Previamente (Booster)",
      context: "Vacunación previa completa (pre-exposición o PEP completa anterior). Serie de vacunación incompleta NO se considera \"vacunado\" — tratar como no vacunado.",
      treatment: {
        firstLine: [
          {
            drug: "Lavado de herida + vacuna IM",
            dose: "1 mL de vacuna cada uno de los días 0 y 3",
            route: "IM",
            duration: "2 dosis",
            note: "Esquema CDC para vacunación previa válida. No añadir inmunoglobulina en esta pauta."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Ante dudas sobre inmunización previa o ante inmunocompromiso, confirma el esquema con salud pública.",
        source: "CDC · Rabies Post-exposure Prophylaxis Guidance, esquema ACIP"
      }
    }
  ]
},

{
  id: 'tetanos',
  name: 'Tétanos',
  aliases: ['tetanos', 'tétanos', 'clostridium tetani', 'trismo', 'espasmo muscular tetanos', 'herida sucia fiebre', 'opistotonus', 'toxoide tetanico', 'profilaxis tetanos'],
  category: 'Prevención / Toxinas',
  icon: '💉',
  subtypes: [
    {
      id: "tetanos-profilaxis",
      name: "Profilaxis Post-Herida",
      context: "Heridas sucias (tierra, heces, saliva), puntiformes profundas, con tejido desvitalizado, quemaduras. Evaluar estado vacunal del paciente.",
      treatment: {
        firstLine: [
          {
            drug: "Td o Tdap según historial",
            dose: "1 dosis de refuerzo si corresponde",
            route: "IM",
            duration: "Dosis única o completar serie",
            note: "Con serie primaria completa: refuerzo si han pasado ≥10 años en herida limpia y menor, o ≥5 años en herida sucia o mayor. Con serie desconocida o incompleta, iniciar o completar ante cualquier herida."
          },
          {
            drug: "Inmunoglobulina antitetánica humana",
            dose: "250 UI una vez",
            route: "IM",
            duration: "Dosis única",
            note: "Si herida sucia o mayor y serie desconocida o incompleta, VIH o inmunodeficiencia grave. No indicada en herida limpia y menor."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Limpia la herida y retira tejido desvitalizado. Los antibióticos no se indican para prevenir el tétanos tras una herida.",
        source: "CDC · Clinical Guidance for Wound Management to Prevent Tetanus"
      }
    },
    {
      id: "tetanos-establecido",
      name: "Tétanos Establecido — Tratamiento",
      context: "Trismo + opistótonos + espasmos musculares dolorosos generalizados desencadenados por estímulos. Disfunción autonómica (HTA/hipotensión, taquicardia/bradicardia). Urgencia de UCI.",
      treatment: {
        firstLine: [
          {
            drug: "Inmunoglobulina Antitetánica Humana (IGAT)",
            dose: "500 UI una vez",
            route: "IM",
            duration: "Dosis única URGENTE (neutraliza la toxina circulante — no la unida al SNC)",
            note: "Neutraliza toxina no unida. La eficacia de infiltrar parte alrededor de la herida es incierta."
          },
          {
            drug: "Metronidazol",
            dose: "500 mg c/8h",
            route: "IV",
            duration: "10-14 días",
            note: "Componente antimicrobiano. Ajustar según protocolo y evaluación especializada."
          },
          {
            drug: "Desbridamiento de la herida",
            dose: "Bajo sedación",
            route: "Quirúrgico",
            duration: "Única vez",
            note: "Limpiar y retirar tejido desvitalizado y cuerpos extraños según evaluación quirúrgica."
          }
        ],
        secondLine: [
          {
            drug: "Diacepam (control de espasmos)",
            dose: "10-30 mg/hr IV infusión continua; titulado",
            route: "IV",
            duration: "Hasta control de espasmos",
            note: "BZD de primera elección para espasmos musculares. Dosis muy altas pueden ser necesarias. Baclofen intratecal en casos refractarios."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Penicilina G (si no hay metronidazol)",
            allergyTo: "Metronidazol no disponible",
            dose: "2-4 MU c/4-6h IV",
            route: "IV",
            duration: "10-14 días",
            note: "Inferior al metronidazol teóricamente pero clínicamente aceptable si es la única opción."
          }
        ],
        notes: "Urgencia hospitalaria. Monitoriza la vía aérea y la disfunción autonómica. El tétanos no confiere inmunidad, por lo que se necesita iniciar o completar vacunación una vez estable.",
        source: "CDC · Clinical Care of Tetanus (inmunoglobulina y medidas generales) · Pauta antimicrobiana de referencia institucional"
      }
    }
  ]
},

{
  id: 'anthrax',
  name: 'Ántrax / Carbunco (Bacillus anthracis)',
  aliases: ['anthrax', 'antrax', 'carbunco', 'bacillus anthracis', 'espora carbunco', 'bioterrorismo', 'exposicion esporas', 'pústula maligna', 'carbunco cutaneo', 'carbunco pulmonar'],
  category: 'Bioterrorismo / Emergencias',
  icon: '⚠️',
  subtypes: [
    {
      id: "anthrax-cutaneo",
      name: "Cutáneo (Pústula Maligna)",
      context: "Forma más frecuente y menos grave. Pápula → vesícula → escara negra indolora + edema gelatinoso extenso. Contacto con animales infectados o cuero. Sin tratamiento puede diseminarse.",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino",
            dose: "500 mg c/12h",
            route: "VO",
            duration: "7–10 días en forma cutánea no complicada, según contexto y guía de salud pública",
            note: "Si bioterrorismo confirmado: 60 días (esporas pueden germinar semanas). En adquisición natural: 7-10 días suficientes."
          },
          {
            drug: "Doxiciclina",
            dose: "200 mg como primera dosis; luego 100 mg cada 12 h",
            route: "VO",
            duration: "7–10 días en forma cutánea no complicada, según contexto y guía de salud pública",
            note: "Igual de eficaz. Alternativa si intolerancia a fluoroquinolonas."
          }
        ],
        secondLine: [
          {
            drug: "Amoxicilina",
            dose: "500 mg c/8h",
            route: "VO",
            duration: "60 días (si cepa sensible documentada)",
            note: "Solo si cepa confirmada sensible a penicilinas (algunas cepas de bioterrorismo son resistentes). No usar empíricamente en bioterrorismo."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clindamicina",
            allergyTo: "Fluoroquinolonas + doxiciclina",
            dose: "300 mg c/8h",
            route: "VO",
            duration: "60 días",
            note: "Además inhibe la producción de toxinas — añadir siempre en formas graves (sistémico o inhalado)."
          }
        ],
        notes: "Si hay signos sistémicos o sospecha de meningitis, usa la vía clínica de enfermedad sistémica y consulta urgentemente a especialistas y salud pública.",
        source: "CDC 2023 · Guidelines for the Prevention and Treatment of Anthrax, tabla 7"
      }
    },
    {
      id: "anthrax-inhalado",
      name: "Inhalado / Sistémico (Bioterrorismo — Alta Mortalidad)",
      context: "Inhalación de esporas. Fase prodrómica flu-like → mediastinitis hemorrágica + sepsis. Radiografía: ensanchamiento mediastínico. Mortalidad >80% si no se trata precozmente. EMERGENCIA DE SALUD PÚBLICA.",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino + meropenem + minociclina · ejemplo en adultos no gestantes",
            dose: "Ciprofloxacino 400 mg cada 8 h + meropenem 2 g cada 8 h + minociclina 200 mg de carga y luego 100 mg cada 12 h",
            route: "IV",
            duration: "Habitualmente al menos 2 semanas, según evolución y valoración especializada",
            note: "Ejemplo de pauta CDC sistémica. Evalúa afectación meníngea y ajusta según función renal, susceptibilidad y población."
          }
        ],
        secondLine: [
          {
            drug: "Raxibacumab u obiltoxaximab · adyuvante",
            dose: "Raxibacumab 40 mg/kg o obiltoxaximab 16 mg/kg",
            route: "IV",
            duration: "Dosis única",
            note: "Seleccionar con salud pública, según disponibilidad y protocolo del producto."
          }
        ],
        allergyAlternatives: [],
        notes: "Urgencia hospitalaria. Coordina tratamiento combinado, soporte y disponibilidad de antitoxina con infectología y salud pública.",
        source: "CDC 2023 · Guidelines for the Prevention and Treatment of Anthrax, tabla 8"
      }
    }
  ]
},

{
  id: 'tularemia',
  name: 'Tularemia (Francisella tularensis)',
  aliases: ['tularemia', 'francisella', 'francisella tularensis', 'ulceroglandular', 'liebre fiebre', 'garrapata linfonodo', 'hunter fever', 'rabbit fever', 'bioterrorismo tularemia'],
  category: 'Zoonosis',
  icon: '🐇',
  subtypes: [
    {
      id: "tularemia-ulceroglandular",
      name: "Ulceroglandular / Glandular (Forma Más Frecuente)",
      context: "Úlcera cutánea en el punto de inoculación + adenopatía regional supurativa. Exposición a conejos, liebres, garrapatas. Fiebre + malestar general. Diagnóstico: serología o cultivo (nivel de bioseguridad alto).",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino",
            dose: "750 mg cada 12 h",
            route: "VO",
            duration: "10 días",
            note: "Pauta CDC para adultos. Ajustar según función renal y situación clínica."
          },
          {
            drug: "Doxiciclina",
            dose: "Carga de 200 mg, luego 100 mg cada 12 h",
            route: "VO/IV",
            duration: "14–21 días",
            note: "Opción en cuadros apropiados; no usar sola en enfermedad grave."
          }
        ],
        secondLine: [
          {
            drug: "Gentamicina",
            dose: "6 mg/kg cada 24 h",
            route: "IV/IM",
            duration: "10 días",
            note: "Valorar si gravedad y situación clínica lo justifican. Individualizar peso, función renal y niveles."
          }
        ],
        allergyAlternatives: [],
        notes: "Coordina toma de muestras y avisa al laboratorio si se sospecha tularemia. Elige tratamiento según gravedad, edad, embarazo y evolución.",
        source: "CDC 2025 · Tularemia Antimicrobial Treatment, tabla de adultos"
      }
    },
    {
      id: "tularemia-pulmonar",
      name: "Pulmonar / Tifoidea (Grave)",
      context: "Formas graves pulmonares o sistémicas. Requieren evaluación hospitalaria y soporte según gravedad.",
      treatment: {
        firstLine: [
          {
            drug: "Gentamicina",
            dose: "6 mg/kg cada 24 h",
            route: "IV/IM",
            duration: "10 días",
            note: "Considerar aminoglucósido inicial en enfermedad grave. Individualizar con monitorización renal y de niveles."
          }
        ],
        secondLine: [
          {
            drug: "Ciprofloxacino",
            dose: "400 mg cada 8 h IV o 750 mg cada 12 h VO",
            route: "IV/VO",
            duration: "10 días",
            note: "Opción eficaz; en enfermedad grave puede considerarse combinación con otra clase activa según valoración especializada."
          }
        ],
        allergyAlternatives: [],
        notes: "Para la atención habitual, CDC indica precauciones estándar. Avisa al laboratorio antes de enviar muestras y coordina con infectología y salud pública.",
        source: "CDC 2025 · Tularemia Antimicrobial Treatment, tabla de adultos"
      }
    }
  ]
},

{
  id: 'leishmaniasis-visceral',
  name: 'Leishmaniasis Visceral (Kala-azar)',
  aliases: ['leishmaniasis', 'leishmania', 'kala azar', 'kala-azar', 'leishmaniosis visceral', 'esplenomegalia fiebre tropico', 'leishmania donovani', 'leishmania infantum', 'pancitopenia fiebre viaje'],
  category: 'Tropicales / Importadas',
  icon: '🦟',
  subtypes: [
    {
      id: "leishmaniasis-inmunocompetente",
      name: "Inmunocompetente",
      context: "Fiebre irregular prolongada + esplenomegalia masiva + pancitopenia + pérdida de peso. India, África oriental, Mediterráneo, América Latina. Diagnóstico: aspirado esplénico/medular/ganglionar + microscopia o PCR Leishmania.",
      treatment: {
        firstLine: [
          {
            drug: "Anfotericina B liposomal",
            dose: "3 mg/kg/día días 1-5, 14 y 21 (total 21 mg/kg)",
            route: "IV",
            duration: "7 dosis; días 1–5, 14 y 21",
            note: "Primera línea en países desarrollados y regiones de alta resistencia a antimoniales. Muy eficaz (>95%) con buen perfil de seguridad. Pauta alternativa: 10 mg/kg/día × 2d (algunos centros)."
          },
          {
            drug: "Miltefosina",
            dose: "2,5 mg/kg/día (máx. 150 mg/día) en 3 tomas en el esquema ASTMH/IDSA",
            route: "VO con comida",
            duration: "28 días",
            note: "Alternativa específica para L. donovani del subcontinente indio en pacientes elegibles. No usar en embarazo ni lactancia."
          }
        ],
        secondLine: [
          {
            drug: "Antimoniato de meglumina (Glucantime®)",
            dose: "20 mg/kg/día IM o IV lenta",
            route: "IM/IV",
            duration: "28-30 días",
            note: "Primera línea histórica. Alta resistencia en la India (>60% en Bihar). Cardiotoxicidad (QT), hepatotoxicidad y pancreatitis — monitorización ECG y enzimas."
          },
          {
            drug: "Anfotericina B desoxicolato",
            dose: "0.75-1 mg/kg/día en días alternos",
            route: "IV",
            duration: "15-20 dosis",
            note: "Si AnfB liposomal no disponible. Mayor nefrotoxicidad — hidratación intensiva."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Paromomicina (Aminosidina)",
            allergyTo: "AnfB + antimoniales + miltefosina",
            dose: "15-20 mg/kg/día IM",
            route: "IM",
            duration: "21 días",
            note: "Disponible en India. Ototoxicidad — evaluar audiometría. Menor eficacia que las anteriores en Europa."
          }
        ],
        notes: "Individualizar por especie, región, estado inmunitario y embarazo. Coordinar diagnóstico y seguimiento por respuesta clínica.",
        source: "CDC · Clinical Care of Leishmaniasis · ASTMH/IDSA 2016"
      }
    },
    {
      id: "leishmaniasis-vih",
      name: "Coinfección VIH / Inmunosupr. (Alto Riesgo de Recaída)",
      context: "CD4 <200/µL habitual. Presentación atípica frecuente (pulmón, piel, tubo digestivo). Alta tasa de recaída (>50% al año). Diagnóstico más difícil — serología puede ser negativa.",
      treatment: {
        firstLine: [
          {
            drug: "Anfotericina B liposomal · L. infantum/chagasi",
            dose: "3–5 mg/kg cada 24 h o pauta intermitente de 4 mg/kg en días 1–5, 10, 17, 24, 31 y 38",
            route: "IV",
            duration: "Objetivo acumulado 20–60 mg/kg según pauta",
            note: "Ejemplos NIH; individualizar según especie y región."
          },
          {
            drug: "Anfotericina B liposomal + miltefosina · L. donovani",
            dose: "5 mg/kg IV días 1, 3, 5, 7, 9 y 11 + miltefosina 50 mg VO cada 12 h",
            route: "IV + VO",
            duration: "Miltefosina 28 días en África oriental o 14 días en el contexto regional indicado por NIH",
            note: "Pauta regional. Valorar embarazo, interacciones y disponibilidad."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Inicia u optimiza TAR cuanto antes según NIH. Considera mantenimiento secundario según estado inmunitario y riesgo de recaída.",
        source: "NIH · Leishmaniasis, infecciones oportunistas en VIH, revisión 2026 · OMS 2022"
      }
    }
  ]
}

]; // fin ANTIBIOTIC_DATA_TROPICAL
