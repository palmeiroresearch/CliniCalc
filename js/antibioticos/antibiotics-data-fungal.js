// ============================================
// CLINICALC — GUÍA ANTIBIÓTICA
// Fúngicas: Invasivas, Profundas y Superficiales (5)
// Fuentes: IDSA 2016/2024 · ESCMID/ECMM 2018/2022 · DHHS 2024 · Sanford Guide 2024
// ============================================

const ANTIBIOTIC_DATA_FUNGAL = [

{
  id: 'aspergilosis-invasiva',
  name: 'Aspergilosis Pulmonar Invasiva (IPA)',
  aliases: ['aspergilosis', 'aspergillus', 'aspergillus fumigatus', 'ipa', 'aspergilosis invasiva', 'halo sign', 'galactomanano', 'neutropenia hongo', 'mould neutropenia'],
  category: 'Fúngicas Invasivas',
  icon: '🍄',
  subtypes: [
    {
      id: "ipa-neutropenico-trasplante",
      name: "Inmunodeprimido Clásico (Neutropenia / Trasplante MO)",
      context: "Principal factor de riesgo: neutropenia prolongada (<500/µL >10 días) y trasplante alogénico de MO. TC tórax: nódulos con signo del halo, cavitación en angioinvasión. Galactomanano sérico y en BAL como biomarcador.",
      treatment: {
        firstLine: [
          {
            drug: "Voriconazol",
            dose: "6 mg/kg c/12h IV × 2 dosis carga → 4 mg/kg c/12h IV → transición VO 200-300 mg c/12h",
            route: "IV → VO",
            duration: "≥6-12 semanas (hasta resolución radiológica + recuperación inmune)",
            note: "Primera línea con mayor evidencia. Monitorizar niveles séricos (objetivo 1-5.5 mg/L). Hepatotoxicidad, alucinaciones visuales, fotosensibilidad."
          },
          {
            drug: "Isavuconazol",
            dose: "200 mg de isavuconazol (equivalen a 372 mg de isavuconazonio) cada 8 h por 6 dosis; luego 200 mg cada 24 h",
            route: "IV/VO",
            duration: "≥6-12 semanas",
            note: "Alternativa al voriconazol. Revisar interacciones y distinguir cantidad de principio activo y de profármaco."
          }
        ],
        secondLine: [
          {
            drug: "Anfotericina B liposomal",
            dose: "3-5 mg/kg/día",
            route: "IV",
            duration: "≥6-12 semanas",
            note: "Si resistencia a azoles (mutación cyp51A), intolerancia o interacciones que impiden voriconazol."
          },
          {
            drug: "Caspofungina",
            dose: "70 mg día 1 → 50 mg/día",
            route: "IV",
            duration: "Hasta mejoría clínica → cambio a azol",
            note: "Como terapia de rescate en monoterapia o combinación con azol en IPA refractaria."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Posaconazol",
            allergyTo: "Voriconazol + Isavuconazol (interacciones o intolerancia)",
            dose: "300 mg c/12h × 2 dosis carga → 300 mg/día (comp. liberación prolongada)",
            route: "VO",
            duration: "≥6-12 semanas",
            note: "Solo formulación de liberación prolongada o IV. No suspensión oral (absorción errática)."
          }
        ],
        notes: "Selecciona según diagnóstico, inmunosupresión, interacciones y susceptibilidad. Monitoriza niveles cuando corresponda. Anfotericina liposomal es alternativa en cuadros seleccionados; revisa sensibilidad en especies con actividad reducida. Las equinocandinas solas se reservan para situaciones de rescate.",
        source: "IDSA 2016 · Aspergilosis invasiva · ECMM/ISHAM, CAPA · Etiquetado de isavuconazonio"
      }
    },
    {
      id: "ipa-uci-no-neutropenico",
      name: "UCI / No Neutropénico (UCIASP)",
      context: "Aspergilosis adquirida en UCI: EPOC grave, corticoides sistémicos, cirrosis avanzada, COVID-19 grave (CAPA). Diagnóstico difícil — galactomanano en BAL + TC + clínica. Mortalidad >50%.",
      treatment: {
        firstLine: [
          {
            drug: "Voriconazol",
            dose: "6 mg/kg c/12h × 2 dosis → 4 mg/kg c/12h IV",
            route: "IV → VO cuando posible",
            duration: "≥6-12 semanas según respuesta",
            note: "Misma pauta que en neutropénico. Monitorizar niveles. Interacciones con sedantes y anestésicos frecuentes en UCI."
          },
          {
            drug: "Isavuconazol",
            dose: "200 mg de isavuconazol (equivalen a 372 mg de isavuconazonio) cada 8 h por 6 dosis; luego 200 mg cada 24 h",
            route: "IV/VO",
            duration: "≥6-12 semanas",
            note: "Alternativa al voriconazol. Revisar interacciones y distinguir cantidad de principio activo y de profármaco."
          }
        ],
        secondLine: [
          {
            drug: "Anfotericina B liposomal",
            dose: "3-5 mg/kg/día IV",
            route: "IV",
            duration: "≥6-12 semanas",
            note: "Si azoles contraindicados o resistencia (Aspergillus terreus y algunas cepas de A. fumigatus con resistencia adquirida)."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Caspofungina",
            allergyTo: "Azoles + AnfB (intolerancia múltiple)",
            dose: "70 mg → 50 mg/día IV",
            route: "IV",
            duration: "Hasta posibilidad de azoles o AnfB",
            note: "Actividad inferior a azoles en IPA — preferir si otras opciones imposibles."
          }
        ],
        notes: "Selecciona según diagnóstico, inmunosupresión, interacciones y susceptibilidad. Monitoriza niveles cuando corresponda. Anfotericina liposomal es alternativa en cuadros seleccionados; revisa sensibilidad en especies con actividad reducida. Las equinocandinas solas se reservan para situaciones de rescate.",
        source: "IDSA 2016 · Aspergilosis invasiva · ECMM/ISHAM, CAPA · Etiquetado de isavuconazonio"
      }
    }
  ]
},

{
  id: 'mucormicosis',
  name: 'Mucormicosis (Zigomicosis)',
  aliases: ['mucormicosis', 'zigomicosis', 'mucor', 'rhizopus', 'hongo negro', 'rinosinusal hongo', 'hongo diabetico', 'hongo cetoacidosis', 'mucor nasal', 'necrosis nasal hongo'],
  category: 'Fúngicas Invasivas',
  icon: '🍄',
  subtypes: [
    {
      id: "mucormicosis-rinocerebral",
      name: "Rinosinusal / Rinocerebral (Diabético / DKA)",
      context: "Diabetes mal controlada / DKA es el principal FR. Triángulo: fiebre + necrosis nasal o palatina negra + oftalmoplegia/proptosis. TC/RMN urgentes. Mortalidad >50% si no se actúa en horas.",
      treatment: {
        firstLine: [
          {
            drug: "Anfotericina B liposomal",
            dose: "5–10 mg/kg cada 24 h; con afectación del SNC, la guía favorece 10 mg/kg cada 24 h",
            route: "IV",
            duration: "Hasta estabilización clínica-radiológica (semanas) → step-down a posaconazol",
            note: "Usar formulación liposomal. Vigila función renal y electrolitos. Ajusta estrategia según extensión y tolerancia."
          }
        ],
        secondLine: [
          {
            drug: "Isavuconazol",
            dose: "200 mg de isavuconazol cada 8 h por 6 dosis; luego 200 mg cada 24 h",
            route: "IV/VO",
            duration: "Individualizar",
            note: "Alternativa o transición especializada. Equivale a 372 mg por dosis de isavuconazonio."
          },
          {
            drug: "Posaconazol de liberación retardada",
            dose: "300 mg cada 12 h el día 1; luego 300 mg cada 24 h",
            route: "VO/IV",
            duration: "Individualizar",
            note: "Alternativa según formulación, absorción y susceptibilidad. Monitorizar exposición cuando proceda."
          }
        ],
        allergyAlternatives: [],
        notes: "Inicia evaluación urgente de extensión y desbridamiento cuando sea posible. Corrige factores metabólicos y reduce inmunosupresión cuando esté indicado. La duración depende de respuesta clínica, radiológica e inmunitaria.",
        source: "ECMM/MSG ERC · Guía global de mucormicosis 2019 y suplemento"
      }
    },
    {
      id: "mucormicosis-pulmonar",
      name: "Pulmonar / Diseminada (Neutropénico / Trasplante)",
      context: "Segunda forma más frecuente. Neutropenia prolongada, trasplante de MO, hemopatías. Puede coexistir con aspergilosis (diagnóstico diferencial difícil). TC: múltiples nódulos, signo del halo inverso.",
      treatment: {
        firstLine: [
          {
            drug: "Anfotericina B liposomal",
            dose: "5–10 mg/kg cada 24 h; con afectación del SNC, la guía favorece 10 mg/kg cada 24 h",
            route: "IV",
            duration: "Hasta respuesta clínica → step-down a isavuconazol/posaconazol VO",
            note: "Usar formulación liposomal. Vigila función renal y electrolitos. Ajusta estrategia según extensión y tolerancia."
          }
        ],
        secondLine: [
          {
            drug: "Isavuconazol",
            dose: "200 mg de isavuconazol cada 8 h por 6 dosis; luego 200 mg cada 24 h",
            route: "IV/VO",
            duration: "Individualizar",
            note: "Alternativa o transición especializada. Equivale a 372 mg por dosis de isavuconazonio."
          },
          {
            drug: "Posaconazol de liberación retardada",
            dose: "300 mg cada 12 h el día 1; luego 300 mg cada 24 h",
            route: "VO/IV",
            duration: "Individualizar",
            note: "Alternativa según formulación, absorción y susceptibilidad. Monitorizar exposición cuando proceda."
          }
        ],
        allergyAlternatives: [],
        notes: "Inicia evaluación urgente de extensión y desbridamiento cuando sea posible. Corrige factores metabólicos y reduce inmunosupresión cuando esté indicado. La duración depende de respuesta clínica, radiológica e inmunitaria.",
        source: "ECMM/MSG ERC · Guía global de mucormicosis 2019 y suplemento"
      }
    }
  ]
},

{
  id: 'micosis-profundas',
  name: 'Micosis Profundas Endémicas',
  aliases: ['histoplasmosis', 'coccidioidomicosis', 'blastomicosis', 'micosis profundas', 'micosis sistemicas', 'histoplasma', 'coccidioides', 'blastomyces', 'hongo endemico', 'viajero fiebre hongo', 'paracoccidioidomicosis'],
  category: 'Fúngicas Invasivas',
  icon: '🍄',
  subtypes: [
    {
      id: "histoplasmosis",
      name: "Histoplasmosis (Histoplasma capsulatum)",
      context: "Endémica en valles del Ohio-Mississippi (USA) y América Latina. Inhalación de esporas en suelos con guano (cuevas, aves). Desde síndrome gripal leve hasta diseminada grave en inmunodeprimidos.",
      treatment: {
        firstLine: [
          {
            drug: "Itraconazol",
            dose: "200 mg c/8h × 3 días → 200 mg c/12h",
            route: "VO (cápsulas con comida grasa o solución oral en ayunas)",
            duration: "6-12 semanas (pulmonar aguda) · 12 meses (diseminada crónica)",
            note: "Si se decide tratar histoplasmosis pulmonar aguda leve o moderada, itraconazol es la opción preferida. Valora formulación, interacciones y niveles."
          },
          {
            drug: "Anfotericina B liposomal",
            dose: "3 mg/kg/día",
            route: "IV",
            duration: "1-2 semanas → step-down a itraconazol",
            note: "Formas graves/diseminadas o con disfunción orgánica. Más rápido comienzo de acción."
          }
        ],
        secondLine: [
          {
            drug: "Fluconazol",
            dose: "400-800 mg/día",
            route: "VO/IV",
            duration: "12 meses",
            note: "Inferior al itraconazol — solo si intolerancia o interacciones que impiden itraconazol."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Voriconazol",
            allergyTo: "Itraconazol (intolerancia)",
            dose: "200 mg c/12h",
            route: "VO",
            duration: "12 meses",
            note: "Menor evidencia que itraconazol pero eficaz. Útil si SNC afectado (mejor penetración)."
          }
        ],
        notes: "IDSA 2025 sugiere evitar tratamiento rutinario en pacientes inmunocompetentes con enfermedad pulmonar leve. En moderada se individualiza según duración, progresión y riesgo. Enfermedad diseminada, grave o del SNC requiere una pauta específica.",
        source: "IDSA Histoplasmosis 2025, pulmonar leve y moderada · NIH Histoplasmosis, diseminada y SNC"
      }
    },
    {
      id: "coccidioidomicosis",
      name: "Coccidioidomicosis (Coccidioides immitis / posadasii)",
      context: "Endémica en desiertos del suroeste de EE.UU., México y América Latina (zonas áridas). 60% asintomática. Formas graves en inmunodeprimidos, embarazadas, afrodescendientes y filipinos.",
      treatment: {
        firstLine: [
          {
            drug: "Fluconazol · pulmonar no meníngea si se indica tratamiento",
            dose: "400 mg cada 24 h como referencia en adultos",
            route: "VO",
            duration: "Individualizar según cuadro",
            note: "Algunos casos pulmonares leves permiten observación con seguimiento. El embarazo requiere evaluación propia."
          },
          {
            drug: "Fluconazol · meningitis coccidioidal",
            dose: "400–1200 mg cada 24 h",
            route: "VO",
            duration: "De por vida, según IDSA",
            note: "Manejo especializado y ajuste por función renal e interacciones."
          }
        ],
        secondLine: [
          {
            drug: "Anfotericina B liposomal · enfermedad grave no meníngea",
            dose: "3–5 mg/kg cada 24 h como referencia",
            route: "IV",
            duration: "Hasta estabilización y transición según especialista",
            note: "La meningitis refractaria requiere otro abordaje."
          }
        ],
        allergyAlternatives: [],
        notes: "Distingue infección pulmonar, diseminada y meníngea. Evita extrapolar dosis y duración de una presentación a otra.",
        source: "IDSA 2016 · Coccidioidomicosis, recomendaciones de enfermedad pulmonar y meningitis"
      }
    },
    {
      id: "blastomicosis",
      name: "Blastomicosis (Blastomyces dermatitidis)",
      context: "Endémica en cuenca del Mississippi-Ohio y Gran Lagos (USA/Canadá). Lesiones pulmonares + cutáneas verrugosas características. Puede diseminarse a hueso, SNC y próstata.",
      treatment: {
        firstLine: [
          {
            drug: "Itraconazol",
            dose: "200 mg c/8h × 3 días → 200 mg c/12h",
            route: "VO",
            duration: "6-12 meses",
            note: "Primera línea en formas leve-moderadas. Monitorizar niveles séricos (objetivo >1 mg/L)."
          },
          {
            drug: "Anfotericina B liposomal",
            dose: "3-5 mg/kg/día",
            route: "IV",
            duration: "1-2 semanas → itraconazol 6-12 meses",
            note: "Inicio en enfermedad grave sin afectación del SNC; continuar con azol según respuesta."
          }
        ],
        secondLine: [
          {
            drug: "Anfotericina B lipídica · afectación del SNC",
            dose: "5 mg/kg cada 24 h",
            route: "IV",
            duration: "4–6 semanas, luego azol durante al menos 12 meses y hasta resolución de alteraciones del LCR",
            note: "La pauta de inducción para SNC es distinta de la pauta pulmonar."
          }
        ],
        allergyAlternatives: [],
        notes: "Individualiza por localización, embarazo e inmunosupresión. Verifica niveles de itraconazol y función hepática cuando se utilice.",
        source: "IDSA 2008 · Blastomicosis, enfermedad pulmonar, diseminada y del SNC"
      }
    }
  ]
},

{
  id: 'micosis-superficiales',
  name: 'Infecciones Fúngicas Superficiales',
  aliases: ['candidiasis oral', 'candidiasis vaginal', 'muguet', 'aftas', 'tinea', 'tiña', 'dermatofitosis', 'onicomicosis', 'pitiriasis versicolor', 'hongos piel', 'hongos uñas', 'pie de atleta', 'tinea pedis', 'tinea corporis', 'tinea capitis'],
  category: 'Fúngicas Superficiales',
  icon: '🔬',
  subtypes: [
    {
      id: "candidiasis-mucocutanea",
      name: "Candidiasis Orofaríngea (Muguet) y Vulvovaginal",
      context: "Muguet: placas blancas despegables en mucosa oral. Vulvovaginal: flujo blanco grumoso + prurito + eritema. Factores de riesgo: antibióticos, corticoides, diabetes, VIH, prótesis dental.",
      treatment: {
        firstLine: [
          {
            drug: "Fluconazol (orofaríngea)",
            dose: "Fluconazol 100–200 mg cada 24 h para candidiasis orofaríngea moderada a grave",
            route: "VO",
            duration: "7-14 días",
            note: "Primera línea sistémica. Superior a nistatina tópica en eficacia."
          },
          {
            drug: "Fluconazol (vulvovaginal no complicada)",
            dose: "150 mg dosis única",
            route: "VO",
            duration: "Dosis única",
            note: "Solo vulvovaginitis no complicada fuera de embarazo. En embarazo se recomiendan azoles tópicos durante 7 días."
          }
        ],
        secondLine: [
          {
            drug: "Nistatina suspensión (orofaríngea leve)",
            dose: "500.000 UI c/6h — retener en boca 2 minutos antes de tragar",
            route: "Tópico oral",
            duration: "7-14 días",
            note: "Solo en formas muy leves o cuando no es posible fluconazol sistémico."
          },
          {
            drug: "Fluconazol 150mg semanal (vulvovaginal recurrente)",
            dose: "150 mg/semana",
            route: "VO",
            duration: "6 meses (supresión)",
            note: "Si ≥4 episodios/año. Reducir dosis gradualmente al finalizar."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Itraconazol (orofaríngea resistente)",
            allergyTo: "Fluconazol / Candida resistente",
            dose: "200 mg/día solución oral",
            route: "VO en ayunas",
            duration: "7-14 días",
            note: "C. glabrata y C. krusei son frecuentemente resistentes a fluconazol — usar equinocandina IV si grave."
          }
        ],
        notes: "Separa candidiasis orofaríngea, esofágica, vulvovaginal e intertrigo. Si es refractaria o recurrente, reevalúa diagnóstico y susceptibilidad.",
        source: "IDSA 2016 · Candidiasis · CDC STI Treatment Guidelines, candidiasis vulvovaginal"
      }
    },
    {
      id: "dermatofitosis",
      name: "Dermatofitosis / Tinea (Trichophyton, Microsporum, Epidermophyton)",
      context: "Tinea pedis (pie de atleta), corporis/cruris (tiña corporal/inguinal), capitis (cuero cabelludo — niños), unguium (onicomicosis — uñas). Diagnóstico: microscopía KOH o cultivo en caso dudoso.",
      treatment: {
        firstLine: [
          {
            drug: "Terbinafina tópica 1% (tinea pedis / corporis / cruris)",
            dose: "Aplicar 1-2 veces/día",
            route: "Tópico",
            duration: "1-2 semanas (corporis) · 2-4 semanas (pedis)",
            note: "Mayor eficacia que azoles tópicos en dermatofitos. Fungicida (no fungistático)."
          },
          {
            drug: "Terbinafina oral (onicomicosis)",
            dose: "250 mg/día",
            route: "VO",
            duration: "6 semanas (uñas manos) · 12 semanas (uñas pies)",
            note: "Confirmar hongo antes de iniciar. Revisar hepatopatía, interacciones y función hepática según ficha."
          }
        ],
        secondLine: [
          {
            drug: "Itraconazol (onicomicosis — pauta pulsos)",
            dose: "200 mg c/12h × 7 días al mes",
            route: "VO",
            duration: "2 meses (manos) · 3 meses (pies)",
            note: "Pauta en pulsos. Útil si fallo a terbinafina o C. albicans concomitante."
          },
          {
            drug: "Griseofulvina (tinea capitis — niños)",
            dose: "10-20 mg/kg/día (micronizada)",
            route: "VO con comida grasa",
            duration: "6-8 semanas",
            note: "Clásico para tinea capitis pediátrica por Microsporum. Terbinafina superior para Trichophyton."
          },
          {
            drug: "Fluconazol (tinea capitis)",
            dose: "3-6 mg/kg/día (máx 150 mg/día)",
            route: "VO",
            duration: "3-6 semanas",
            note: "Alternativa si intolerancia a griseofulvina o terbinafina."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Clotrimazol crema 1% o Miconazol crema 2%",
            allergyTo: "Terbinafina tópica",
            dose: "2 veces/día",
            route: "Tópico",
            duration: "4 semanas",
            note: "Azoles tópicos: fungistáticos, requieren mayor duración que terbinafina."
          }
        ],
        notes: "En cuero cabelludo suele requerirse tratamiento sistémico; el champú puede ser coadyuvante. Evita corticoides tópicos ante tiña posible. Si es extensa o refractaria, verifica etiología y considera resistencia en vez de cambios empíricos repetidos.",
        source: "CDC · Treatment of Ringworm y Emerging Ringworm · DailyMed terbinafina oral"
      }
    },
    {
      id: "pitiriasis-versicolor",
      name: "Pitiriasis Versicolor (Malassezia furfur)",
      context: "Máculas hipo o hiperpigmentadas con fina descamación en tronco y espalda. Climas cálidos-húmedos. Diagnóstico: luz de Wood (fluorescencia amarillo-verdosa) o KOH (espagueti con albóndigas). No contagiosa.",
      treatment: {
        firstLine: [
          {
            drug: "Ketoconazol champú 2%",
            dose: "Aplicar en área afectada y piel circundante, dejar 5 minutos y enjuagar",
            route: "Tópica",
            duration: "Según etiquetado local; el etiquetado consultado admite una aplicación",
            note: "La repigmentación puede tardar pese a respuesta micológica."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "El tratamiento tópico suele ser suficiente. Recurrencias extensas o falta de respuesta requieren confirmar diagnóstico y valorar otras pautas.",
        source: "DailyMed · Ketoconazole shampoo 2%, sección de pitiriasis versicolor"
      }
    }
  ]
},

{
  id: 'pcp-no-vih',
  name: 'Pneumocystis jirovecii (PCP) — No VIH',
  aliases: ['pcp', 'pneumocystis', 'pneumocystis jirovecii', 'pneumocystis carinii', 'pcp trasplante', 'pcp corticoides', 'pcp oncologico', 'infiltrado intersticial hongo', 'neumonía pneumocystis no vih'],
  category: 'Fúngicas Invasivas',
  icon: '🫁',
  subtypes: [
    {
      id: "pcp-trasplante-inmunosupr",
      name: "Trasplante de Órgano Sólido / Trasplante de MO",
      context: "Pico de incidencia: 1-6 meses post-trasplante. Presentación más aguda que en VIH (días en lugar de semanas). Fiebre + disnea rápidamente progresiva + SatO2↓ + Rx/TC: vidrio deslustrado bilateral.",
      treatment: {
        firstLine: [
          {
            drug: "TMP/SMX",
            dose: "15-20 mg/kg/día (parte TMP) en 3-4 dosis",
            route: "IV (formas moderadas-graves) → VO si mejoría",
            duration: "21 días",
            note: "Expresar la dosis por el componente TMP y ajustar según función renal. Considerar vía IV inicial en enfermedad grave."
          }
        ],
        secondLine: [
          {
            drug: "Pentamidina isetionato",
            dose: "4 mg/kg/día IV",
            route: "IV",
            duration: "21 días",
            note: "Si alergia o intolerancia a TMP/SMX. Hipoglucemia, hipotensión, nefrotoxicidad — monitorizar glucemia."
          },
          {
            drug: "Primaquina + Clindamicina",
            dose: "Primaquina 30 mg/día + Clindamicina 600 mg c/6h IV",
            route: "IV/VO",
            duration: "21 días",
            note: "Alternativa razonable. Descartar déficit de G6PD antes de usar primaquina."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Atovaquona",
            allergyTo: "TMP/SMX + pentamidina (formas leves)",
            dose: "750 mg c/12h con comida grasa",
            route: "VO",
            duration: "21 días"
          }
        ],
        notes: "Individualiza los corticoides en personas sin VIH. No extrapoles automáticamente el umbral ni la pauta empleados en VIH. Evalúa inmunosupresión y necesidad de profilaxis secundaria según el antecedente clínico.",
        source: "ECIL · Tratamiento de Pneumocystis en pacientes sin VIH · Ensayo PIC 2025, corticoides adyuvantes"
      }
    },
    {
      id: "pcp-corticoides-oncologico",
      name: "Corticoides Sistémicos / Biológicos / Oncológico",
      context: "Prednisona >20mg/día × >4 semanas, rituximab, inhibidores de checkpoint, quimioterapia (fludarabina, ciclofosfamida). Presentación aguda similar a trasplante.",
      treatment: {
        firstLine: [
          {
            drug: "TMP/SMX",
            dose: "15-20 mg/kg/día (parte TMP) en 3-4 dosis",
            route: "IV → VO si mejoría",
            duration: "21 días",
            note: "Expresar la dosis por el componente TMP y ajustar según función renal. Considerar vía IV inicial en enfermedad grave."
          }
        ],
        secondLine: [
          {
            drug: "Pentamidina isetionato",
            dose: "4 mg/kg/día",
            route: "IV",
            duration: "21 días",
            note: "Si intolerancia a TMP/SMX"
          },
          {
            drug: "Primaquina + Clindamicina",
            dose: "Primaquina 30 mg/día + Clindamicina 600-900 mg c/6-8h",
            route: "IV/VO",
            duration: "21 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Atovaquona",
            allergyTo: "TMP/SMX (formas leves-moderadas)",
            dose: "750 mg c/12h VO con comida grasa",
            route: "VO",
            duration: "21 días"
          }
        ],
        notes: "Individualiza los corticoides en personas sin VIH. No extrapoles automáticamente el umbral ni la pauta empleados en VIH. Evalúa inmunosupresión y necesidad de profilaxis secundaria según el antecedente clínico.",
        source: "ECIL · Tratamiento de Pneumocystis en pacientes sin VIH · Ensayo PIC 2025, corticoides adyuvantes"
      }
    }
  ]
}

]; // fin ANTIBIOTIC_DATA_FUNGAL
