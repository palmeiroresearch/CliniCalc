// ============================================
// CLINICALC — GUÍA ANTIBIÓTICA
// Lote 2 — Tropicales / Bioterrorismo (5)
// Fuentes: OMS/PAHO · CDC · DNDi · Sanford Guide 2024
// ============================================

const ANTIBIOTIC_DATA_TROPICAL2 = [

{
  id: 'dengue',
  name: 'Dengue',
  aliases: ['fiebre dengue', 'dengue hemorragico', 'arbovirosis', 'fiebre rompehuesos'],
  category: 'Tropicales / Importadas',
  icon: '🦟',
  subtypes: [
    {
      id: "dengue-sin-alarma",
      name: "Sin signos de alarma",
      context: "Fiebre + 2 criterios (náuseas/vómitos, exantema, mialgias/artralgias, prueba del torniquete positiva, leucopenia) sin signos de alarma. Manejo ambulatorio.",
      treatment: {
        firstLine: [
          {
            drug: "Paracetamol",
            dose: "500-1000 mg c/6-8h (máx. 3 g/día)",
            route: "VO",
            duration: "Según fiebre/dolor",
            note: "NO usar AINEs (ibuprofeno, ácido acetilsalicílico) — riesgo de sangrado"
          }
        ],
        notes: "Prioriza hidratación oral y seguimiento según riesgo y fase de la enfermedad. Reconsulta ante dolor abdominal intenso, vómitos persistentes, sangrado, letargia o deterioro. Evita aspirina y AINE.",
        source: "OMS 2025 · Manejo clínico de enfermedades arbovirales · OPS dengue"
      }
    },
    {
      id: "dengue-con-alarma-grave",
      name: "Con signos de alarma / Dengue grave",
      context: "Dolor abdominal intenso, vómitos persistentes, acumulación de líquidos, sangrado de mucosas, letargia, hepatomegalia, aumento del hematocrito con caída rápida de plaquetas, o shock/extravasación grave de plasma.",
      treatment: {
        firstLine: [
          {
            drug: "Fluidoterapia IV con cristaloides (Ringer lactato/SSN 0,9%)",
            dose: "Guiada por hematocrito seriado y estado hemodinámico",
            route: "IV",
            duration: "Según evolución (fase crítica 24-48h)"
          }
        ],
        notes: "Monitoriza perfusión, diuresis, hematocrito y evolución. Individualiza líquidos según respuesta y fase clínica para evitar sobrecarga. La trombocitopenia aislada sin sangrado no indica transfusión profiláctica de plaquetas.",
        source: "OMS 2025 · Manejo clínico de enfermedades arbovirales · OPS dengue"
      }
    }
  ]
},

{
  id: 'fiebre-tifoidea',
  name: 'Fiebre Tifoidea (Salmonella typhi)',
  aliases: ['tifoidea', 'salmonella typhi', 'fiebre enterica', 'typhoid fever'],
  category: 'Tropicales / Importadas',
  icon: '🦠',
  subtypes: [
    {
      id: "tifoidea-no-complicada",
      name: "No complicada",
      context: "Fiebre prolongada, dolor abdominal, cefalea, en paciente procedente de zona endémica o con viaje reciente, sin signos de gravedad.",
      treatment: {
        firstLine: [
          {
            drug: "Azitromicina",
            dose: "1 g el primer día; luego 500 mg cada 24 h como pauta de referencia",
            route: "VO",
            duration: "7 días en total según pauta y evolución",
            note: "Ejemplo donde la susceptibilidad esperada respalda azitromicina. Revisar antecedentes de viaje y resistencia."
          }
        ],
        secondLine: [
          {
            drug: "Ceftriaxona",
            dose: "2 g cada 24 h",
            route: "IV",
            duration: "Según evolución y susceptibilidad",
            note: "Opción en viajeros de la mayoría de regiones cuando el riesgo de resistencia a ceftriaxona es bajo."
          }
        ],
        allergyAlternatives: [],
        notes: "Obtén hemocultivos y ajusta a susceptibilidad. CDC desaconseja fluoroquinolonas empíricas por resistencia frecuente. En sospecha de cepas XDR, adapta a origen y epidemiología.",
        source: "CDC Yellow Book 2026 · Typhoid and Paratyphoid Fever · OMS AWaRe Antibiotic Book, dosificación"
      }
    },
    {
      id: "tifoidea-grave",
      name: "Grave / complicada (shock, perforación, encefalopatía)",
      context: "Fiebre tifoidea con shock séptico, delirio/encefalopatía tifoídica o perforación intestinal.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona",
            dose: "2 g cada 24 h",
            route: "IV",
            duration: "Según respuesta, foco y susceptibilidad",
            note: "Si el perfil epidemiológico respalda actividad. Si riesgo de XDR, valorar la alternativa con infectología."
          },
          {
            drug: "Meropenem · alto riesgo de XDR con enfermedad complicada",
            dose: "1 g cada 8 h como dosis de referencia intravenosa en adultos",
            route: "IV",
            duration: "Individualizar",
            note: "Ejemplo cuando un carbapenémico está indicado por epidemiología. Ajustar según función renal."
          }
        ],
        notes: "Evalúa shock, perforación, hemorragia y otros focos. CDC recomienda considerar carbapenémico empírico para enfermedad complicada con exposición vinculada a resistencia a ceftriaxona, por ejemplo en Pakistán o Irak. Ajusta según cultivos.",
        source: "CDC Yellow Book 2026 · Typhoid and Paratyphoid Fever · OMS AWaRe y UCSF IDMP, dosificación",
        secondLine: [],
        allergyAlternatives: []
      }
    }
  ]
},

{
  id: 'enfermedad-chagas',
  name: 'Enfermedad de Chagas',
  aliases: ['tripanosomiasis americana', 'chagas', 'trypanosoma cruzi', 'mal de chagas'],
  category: 'Zoonosis',
  icon: '🦠',
  subtypes: [
    {
      id: "chagas-fase-aguda",
      name: "Fase aguda",
      context: "Infección reciente por Trypanosoma cruzi (vectorial, transfusional, congénita u oral) — fiebre, chagoma/signo de Romaña, o hallazgo parasitológico/serológico agudo.",
      treatment: {
        firstLine: [
          {
            drug: "Benznidazol",
            dose: "5–8 mg/kg/día en 2 dosis como referencia NIH en adultos con VIH; la mayoría de expertos limita a 300 mg/día",
            route: "VO",
            duration: "60 días",
            note: "Pauta de referencia en adultos con VIH. En otros pacientes consulta la pauta por edad, peso y protocolo nacional; monitoriza toxicidad."
          }
        ],
        secondLine: [
          {
            drug: "Nifurtimox",
            dose: "8-10 mg/kg/día dividido c/6-8h",
            route: "VO",
            duration: "60-90 días",
            note: "Si intolerancia o contraindicación a Benznidazol"
          }
        ],
        notes: "Coordina confirmación, tratamiento y seguimiento especializado. En inmunosupresión, valora reactivación y seguimiento parasitológico; individualiza supresión secundaria.",
        source: "NIH · Chagas en adultos y adolescentes con VIH, revisión 2026 · CDC, atención clínica de Chagas"
      }
    },
    {
      id: "chagas-reactivacion",
      name: "Reactivación en inmunosuprimido (VIH, trasplante)",
      context: "Reactivación de infección crónica en paciente con VIH avanzado, trasplante de órgano sólido o inmunosupresión farmacológica — puede cursar con meningoencefalitis o miocarditis grave.",
      treatment: {
        firstLine: [
          {
            drug: "Benznidazol",
            dose: "5–8 mg/kg/día en 2 dosis como referencia NIH en adultos con VIH; la mayoría de expertos limita a 300 mg/día",
            route: "VO",
            duration: "60 días, iniciar precozmente ante sospecha",
            note: "Pauta de referencia en adultos con VIH. En otros pacientes consulta la pauta por edad, peso y protocolo nacional; monitoriza toxicidad."
          }
        ],
        notes: "Coordina confirmación, tratamiento y seguimiento especializado. En inmunosupresión, valora reactivación y seguimiento parasitológico; individualiza supresión secundaria.",
        source: "NIH · Chagas en adultos y adolescentes con VIH, revisión 2026 · CDC, atención clínica de Chagas"
      }
    }
  ]
},

{
  id: 'botulismo',
  name: 'Botulismo',
  aliases: ['clostridium botulinum', 'intoxicacion botulinica', 'botulism'],
  category: 'Prevención / Toxinas',
  icon: '⚠️',
  subtypes: [
    {
      id: "botulismo-alimentario",
      name: "Transmitido por alimentos",
      context: "Parálisis flácida descendente simétrica, afectación de pares craneales (diplopía, disfagia, disartria) tras ingesta de alimento contaminado (conservas caseras, enlatados).",
      treatment: {
        firstLine: [
          {
            drug: "Antitoxina botulínica equina heptavalente",
            dose: "Adultos: 1 vial de antitoxina heptavalente, diluido y administrado conforme al producto y protocolo",
            route: "IV",
            duration: "Administrar lo antes posible, sin esperar confirmación de laboratorio"
          }
        ],
        notes: "Coordina antitoxina y soporte respiratorio de inmediato con salud pública. No esperes confirmación de laboratorio para tratar si está indicada. Los antibióticos no neutralizan la toxina del botulismo alimentario.",
        source: "CDC · Clinical Guidelines for Diagnosis and Treatment of Botulism, 2021"
      }
    },
    {
      id: "botulismo-herida",
      name: "De herida",
      context: "Botulismo secundario a colonización de una herida (clásicamente asociado a uso de drogas inyectables) por Clostridium botulinum.",
      treatment: {
        firstLine: [
          {
            drug: "Antitoxina botulínica + Penicilina G",
            dose: "Antitoxina heptavalente: en adultos, 1 vial según protocolo. Penicilina G: 3–4 millones de unidades cada 4 h como referencia si procede",
            route: "IV",
            duration: "Penicilina 7-10 días"
          }
        ],
        secondLine: [
          {
            drug: "Metronidazol",
            dose: "500 mg c/8h",
            route: "IV",
            duration: "7-10 días",
            note: "Alternativa a Penicilina G"
          }
        ],
        notes: "Coordina antitoxina y soporte urgente. Valora desbridamiento y antimicrobianos para la infección de la herida, con especial atención a fármacos que pueden agravar el bloqueo neuromuscular.",
        source: "CDC · Clinical Guidelines for Diagnosis and Treatment of Botulism, 2021 · Dosis de penicilina según protocolo institucional"
      }
    }
  ]
},

{
  id: 'peste',
  name: 'Peste (Yersinia pestis)',
  aliases: ['yersinia pestis', 'peste bubonica', 'peste neumonica', 'plague'],
  category: 'Bioterrorismo / Emergencias',
  icon: '🐀',
  subtypes: [
    {
      id: "peste-bubonica",
      name: "Bubónica",
      context: "Fiebre alta de inicio brusco con adenopatía dolorosa (bubón) tras exposición a pulgas/roedores en zona endémica.",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino",
            dose: "400 mg IV cada 8 h o 750 mg VO cada 12 h",
            route: "IV/VO",
            duration: "10–14 días",
            note: "Referencia CDC en adultos; ajusta función renal y vía por gravedad."
          },
          {
            drug: "Gentamicina",
            dose: "5 mg/kg cada 24 h",
            route: "IV/IM",
            duration: "10–14 días",
            note: "Monitorizar niveles y función renal."
          }
        ],
        secondLine: [
          {
            drug: "Doxiciclina",
            dose: "100 mg c/12h",
            route: "IV/VO",
            duration: "10-14 días"
          },
          {
            drug: "Ciprofloxacino",
            dose: "400 mg IV c/12h → 500 mg VO c/12h",
            route: "IV/VO",
            duration: "10-14 días"
          }
        ],
        notes: "Inicia tratamiento ante sospecha clínica y avisa de inmediato a salud pública. Valora forma neumónica o septicémica, que cambia el manejo.",
        source: "CDC · Clinical Care of Plague, recomendaciones 2021"
      }
    },
    {
      id: "peste-neumonica",
      name: "Neumónica (aislamiento respiratorio estricto)",
      context: "Forma primaria (inhalación) o secundaria (diseminación hematógena) con neumonía rápidamente progresiva — mortalidad cercana al 100% sin tratamiento en las primeras 24h.",
      treatment: {
        firstLine: [
          {
            drug: "Ciprofloxacino",
            dose: "400 mg cada 8 h",
            route: "IV",
            duration: "10–14 días",
            note: "Referencia CDC en adultos. En enfermedad grave, valoración especializada para elegir monoterapia o combinación."
          },
          {
            drug: "Gentamicina",
            dose: "5 mg/kg cada 24 h",
            route: "IV/IM",
            duration: "10–14 días",
            note: "Alternativa o componente de combinación según gravedad. Monitorizar niveles y función renal."
          }
        ],
        secondLine: [],
        notes: "Usa precauciones estándar y de gotas hasta al menos 48 horas de tratamiento eficaz y mejoría clínica. Avisa a salud pública y coordina evaluación de contactos.",
        source: "CDC · Clinical Care of Plague, recomendaciones 2021",
        allergyAlternatives: []
      }
    }
  ]
}

];
