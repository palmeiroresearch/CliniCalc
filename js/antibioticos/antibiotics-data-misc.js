// ============================================
// CLINICALC — GUÍA ANTIBIÓTICA
// Misceláneos: GI, Cardio, Piel menor, Neurológico, Diálisis (8)
// Fuentes: IDSA · ACG · ESC · ESCMID · Sanford Guide 2024
// ============================================

const ANTIBIOTIC_DATA_MISC = [

{
  id: 'gastroenteritis',
  name: 'Gastroenteritis Infecciosa',
  aliases: ['gastroenteritis', 'diarrea aguda', 'diarrea infecciosa', 'salmonella', 'campylobacter', 'shigella', 'giardia', 'giardiasis', 'cryptosporidium', 'diarrea viajero', 'fiebre tifoidea', 'intoxicacion alimentaria'],
  category: 'Gastrointestinal',
  icon: '🦠',
  subtypes: [
    {
      id: "gastroenteritis-bacteriana",
      name: "Bacteriana (Salmonella, Campylobacter, Shigella)",
      context: "Diarrea aguda ± sangre, fiebre, náuseas. La mayoría autolimitada (3-7 días). Antibióticos solo indicados en casos específicos — el uso indiscriminado selecciona resistencias.",
      treatment: {
        firstLine: [
          {
            drug: "Rehidratación oral / IV — PRIMERO",
            dose: "SRO OMS o suero fisiológico IV si deshidratación grave",
            route: "VO / IV",
            duration: "Hasta tolerancia oral y deshidratación corregida",
            note: "El tratamiento principal de toda gastroenteritis es la reposición hídrica. Los antibióticos son un complemento selectivo."
          },
          {
            drug: "Azitromicina · si el escenario y la susceptibilidad la respaldan",
            dose: "500 mg/día",
            route: "VO",
            duration: "3–5 días en los ejemplos de Campylobacter o Shigella; individualizar",
            note: "No usar como pauta empírica universal. Considera resistencia local."
          },
          {
            drug: "Ciprofloxacino (Shigella / Salmonella / Viajero grave)",
            dose: "500 mg c/12h",
            route: "VO",
            duration: "3 días (Shigella) · 5-7 días (Salmonella)",
            note: "Solo si el escenario y la susceptibilidad a fluoroquinolonas lo respaldan."
          }
        ],
        secondLine: [
          {
            drug: "Ceftriaxona (Fiebre tifoidea grave / Salmonella con bacteriemia)",
            dose: "2g/día",
            route: "IV",
            duration: "10-14 días",
            note: "Salmonella typhi grave o bacteriémica, inmunodeprimidos, extremos de edad."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Doxiciclina (Vibrio cholerae)",
            allergyTo: "Azitromicina + fluoroquinolonas",
            dose: "300 mg dosis única o 100 mg c/12h × 3d",
            route: "VO",
            duration: "1-3 días",
            note: "Cólera: acorta la duración de la diarrea y reduce la excreción del vibrión."
          }
        ],
        notes: "La rehidratación es prioritaria. La diarrea con sangre por sí sola no es indicación de antibiótico empírico. Considera las excepciones de IDSA según gravedad, disentería bacilar presunta, inmunosupresión o viaje. Evita antibióticos si sospechas STEC O157, STEC productor de toxina Shiga 2 o si se desconoce el genotipo. Si se sospecha fiebre entérica, consulta su ficha específica.",
        source: "IDSA 2017 · Diarrea infecciosa, recomendaciones 30–36"
      }
    },
    {
      id: "gastroenteritis-parasitaria",
      name: "Parasitaria (Giardia, Cryptosporidium, Entamoeba)",
      context: "Diarrea crónica/subaguda, malabsorción, distensión. Giardia: diarrea espumosa + flatulencia + pérdida de peso. Cryptosporidium: severo en inmunodeprimidos. E. histolytica: disentería amebiana.",
      treatment: {
        firstLine: [
          {
            drug: "Tinidazol · giardiasis",
            dose: "2 g una vez con alimentos",
            route: "VO",
            duration: "Dosis única",
            note: "Referencia en adultos. Si persisten síntomas, confirma infección y descarta reinfección antes de cambiar terapia."
          },
          {
            drug: "Nitazoxanida (Cryptosporidium / Giardia)",
            dose: "500 mg c/12h",
            route: "VO con comida",
            duration: "3 días",
            note: "Para criptosporidiosis en inmunocompetentes. En VIH, optimiza TAR y manejo de soporte; la eficacia de nitazoxanida en inmunocomprometidos es incierta."
          },
          {
            drug: "Metronidazol + Paromomicina (E. histolytica)",
            dose: "Metronidazol 750 mg c/8h × 7-10d → Paromomicina 25-35 mg/kg/día × 7d",
            route: "VO",
            duration: "7-10d + 7d",
            note: "Metronidazol elimina trofozoítos tisulares; paromomicina elimina quistes luminales. AMBOS obligatorios para prevenir recaída."
          }
        ],
        secondLine: [
          {
            drug: "Tinidazol (Giardia / Entamoeba)",
            dose: "2g dosis única (Giardia) · 2g/día × 3d (Entamoeba)",
            route: "VO",
            duration: "1-3 días",
            note: "Más cómodo que metronidazol. Misma eficacia o superior."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Albendazol (Giardia)",
            allergyTo: "Metronidazol/tinidazol",
            dose: "400 mg/día",
            route: "VO",
            duration: "5 días",
            note: "Alternativa con menor evidencia que metronidazol."
          }
        ],
        notes: "Distingue Giardia, Cryptosporidium y E. histolytica. En amebiasis invasiva, completa con agente luminal. Prioriza rehidratación según gravedad.",
        source: "CDC, atención clínica para giardiasis y criptosporidiosis · DailyMed tinidazol · CDC Yellow Book, amebiasis"
      }
    },
    {
      id: "helicobacter-pylori",
      name: "H. pylori — Úlcera Péptica (Erradicación)",
      context: "H. pylori en úlcera gastroduodenal activa o cicatricial, dispepsia funcional, linfoma MALT, o síntomas de infección. Diagnóstico: test del aliento C13/C14, antígeno en heces o biopsia endoscópica.",
      treatment: {
        firstLine: [
          {
            drug: "Cuádruple optimizada con bismuto",
            dose: "IBP en dosis estándar cada 12 h; subcitrato de bismuto 120–300 mg cada 6 h o subsalicilato 300–524 mg cada 6 h; tetraciclina 500 mg cada 6 h; metronidazol 500 mg cada 6–8 h",
            route: "VO",
            duration: "14 días",
            note: "Opción empírica ACG cuando se desconoce la susceptibilidad."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Individualiza si hubo tratamientos previos. Evita esquemas con claritromicina o levofloxacino sin susceptibilidad demostrada. Confirma erradicación al menos 4 semanas después del tratamiento: suspende IBP 2 semanas y antibióticos o bismuto 4 semanas antes de la prueba.",
        source: "ACG · Guía de tratamiento de Helicobacter pylori 2024"
      }
    }
  ]
},

{
  id: 'pericarditis-infecciosa',
  name: 'Pericarditis Infecciosa',
  aliases: ['pericarditis', 'pericarditis viral', 'pericarditis bacteriana', 'derrame pericardico', 'dolor toracico pleuritico', 'frote pericardico', 'pericarditis purolenta', 'tamponade'],
  category: 'Cardiovascular',
  icon: '❤️',
  subtypes: [
    {
      id: "pericarditis-viral-idiopatica",
      name: "Viral / Idiopática (90% de los casos)",
      context: "Dolor torácico pleurítico + frote pericárdico + cambios difusos del ST + derrame pericárdico. Coxsackievirus, echovirus, influenza, VHH-6 más frecuentes. La mayoría autolimitada.",
      treatment: {
        firstLine: [
          {
            drug: "Ibuprofeno + colchicina",
            dose: "Ibuprofeno 600–800 mg cada 8 h; colchicina 0,5 mg cada 12 h o cada 24 h si peso <70 kg o corresponde ajuste",
            route: "VO",
            duration: "AINE habitualmente 1–2 semanas y reducción según respuesta; colchicina al menos 3 meses",
            note: "Valora contraindicaciones de AINE, función renal, interacciones y gastroprotección."
          },
          {
            drug: "AAS + colchicina",
            dose: "AAS 750–1000 mg cada 8 h; colchicina con pauta por peso y función renal",
            route: "VO",
            duration: "Individualizar AAS y su descenso; colchicina al menos 3 meses",
            note: "Alternativa según contexto cardiovascular."
          }
        ],
        secondLine: [
          {
            drug: "Corticoides (solo si refractaria a AINE + colchicina)",
            dose: "Prednisona 0.2-0.5 mg/kg/día",
            route: "VO",
            duration: "2-4 semanas con pauta decreciente lenta",
            note: "ÚLTIMA OPCIÓN. Los corticoides aumentan el riesgo de recurrencia si se usan como primera línea o a dosis altas. Solo si contraindicación a AINE o enfermedad sistémica inflamatoria subyacente."
          }
        ],
        allergyAlternatives: [],
        notes: "Restringe ejercicio durante la fase activa y guía la reanudación por remisión y reevaluación. Evalúa derrame, tamponade y posible afectación miocárdica.",
        source: "ESC 2025 · Miocarditis y pericarditis, tratamiento de pericarditis"
      }
    },
    {
      id: "pericarditis-bacteriana-purulenta",
      name: "Purulenta / Bacteriana (Urgencia)",
      context: "Rara (<1% pericarditis). S. aureus, neumococo, Gram-negativos. Fiebre alta + toxicidad sistémica + rápido desarrollo de tamponade. Alta mortalidad sin tratamiento.",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina + ceftriaxona · ejemplo si la epidemiología lo respalda",
            dose: "Vancomicina 15–20 mg/kg cada 8–12 h con función renal conservada como referencia inicial + ceftriaxona 2 g cada 24 h",
            route: "IV",
            duration: "Al menos 3 semanas según control del foco y evolución",
            note: "Individualizar por origen, cultivos y riesgo de resistencia; monitorizar vancomicina según protocolo."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Sospecha de pericarditis purulenta requiere drenaje urgente y toma de muestras, incluso sin compromiso hemodinámico. Coordina la estrategia de drenaje con cardiología y cirugía. Ajusta antimicrobianos a microbiología.",
        source: "ESC 2025 · Miocarditis y pericarditis, pericarditis purulenta · UCSF IDMP, dosis en adultos"
      }
    }
  ]
},

{
  id: 'miocarditis-viral',
  name: 'Miocarditis Viral',
  aliases: ['miocarditis', 'miocarditis viral', 'miocarditis fulminante', 'insuficiencia cardiaca aguda joven', 'troponina elevada viral', 'carditis viral', 'miocarditis covid', 'miocarditis post-covid'],
  category: 'Cardiovascular',
  icon: '❤️',
  subtypes: [
    {
      id: "miocarditis-aguda",
      name: "Miocarditis Aguda / Subaguda",
      context: "Dolor torácico + disnea + troponina elevada + disfunción sistólica nueva en contexto vírico reciente (coxsackievirus, parvovirus B19, adenovirus, VHH-6, SARS-CoV-2). RMN cardíaca (secuencias T2 y LGE): diagnóstico de referencia.",
      treatment: {
        firstLine: [
          {
            drug: "Tratamiento de soporte (IC aguda)",
            dose: "IECA/ARA-II + betabloqueante si FEVI reducida + diuréticos si congestión",
            route: "VO/IV",
            duration: "Indefinido según FEVI",
            note: "Trata insuficiencia cardíaca según estabilidad hemodinámica y evaluación cardiológica. No iniciar betabloqueo durante shock activo."
          },
          {
            drug: "Reposo absoluto",
            dose: "Restricción actividad física intensa hasta normalización de troponina y FEVI",
            route: "—",
            duration: "Hasta remisión, con reevaluación individual de retorno al ejercicio",
            note: "El ejercicio durante la fase inflamatoria aumenta el riesgo de arritmias y muerte súbita. Atletas: 3-6 meses mínimo de restricción deportiva."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "La sospecha de miocarditis no indica antimicrobianos empíricos de rutina. Inestabilidad, arritmias graves o bloqueo requieren evaluación urgente. Imagen, biopsia y terapias etiológicas se individualizan.",
        source: "ESC 2025 · Miocarditis y pericarditis, evaluación y tratamiento de miocarditis"
      }
    }
  ]
},

{
  id: 'paroniquia',
  name: 'Paroniquia (Perionixis)',
  aliases: ['paroniquia', 'perionixis', 'infeccion uña', 'infeccion pliegue ungueal', 'paroniquía aguda', 'paroniquia cronica', 'dedo inflamado uña', 'pus uña'],
  category: 'Piel / Tejidos Blandos',
  icon: '🤚',
  subtypes: [
    {
      id: "paroniquia-aguda",
      name: "Aguda (Bacteriana — S. aureus, Estreptococo)",
      context: "Inflamación dolorosa del pliegue ungueal lateral/proximal de instauración aguda. Fluctuación = colección purulenta. Trauma, mordedura de uñas o manipulación como desencadenante.",
      treatment: {
        firstLine: [
          {
            drug: "Drenaje + Amoxicilina-Clavulánico",
            dose: "AmoxiClav 875/125 mg c/12h VO (si celulitis extensa)",
            route: "VO",
            duration: "5-7 días",
            note: "Antibiótico oral reservado para celulitis extensa, inmunosupresión u otro factor clínico. Seleccionar según flora y exposición."
          },
          {
            drug: "Solo drenaje (sin antibiótico) si no hay celulitis",
            dose: "Incisión con hoja n°11 o aguja bajo anestesia local",
            route: "Local",
            duration: "Única",
            note: "La mayoría de paroniquia aguda fluctuante solo necesita drenaje, cura local y calor húmedo — sin antibiótico."
          }
        ],
        secondLine: [
          {
            drug: "Clindamicina (si MRSA probable)",
            dose: "300 mg c/8h",
            route: "VO",
            duration: "5-7 días",
            note: "Si factores de riesgo MRSA (herida por mordedura, MRSA previo, adicto a drogas IV)."
          },
          {
            drug: "TMP/SMX (si MRSA probable)",
            dose: "1DS c/12h",
            route: "VO",
            duration: "5-7 días"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Cefalexina",
            allergyTo: "Amoxicilina (alergia no severa)",
            dose: "500 mg c/6h",
            route: "VO",
            duration: "5-7 días"
          }
        ],
        notes: "Diferencia inflamación localizada de absceso. Tras drenaje adecuado de un cuadro no complicado, normalmente no se requiere antibiótico sistémico.",
        source: "AAFP · Acute and Chronic Paronychia · UCSF IDMP, dosis en adultos"
      }
    },
    {
      id: "paroniquia-cronica",
      name: "Crónica (Fúngica — Candida spp.)",
      context: "Pliegue ungueal eritematoso, engrosado, sin pus, con distrofia ungueal de evolución >6 semanas. Manos inmersas en agua (cocina, limpieza). Candida albicans es el agente más frecuente.",
      treatment: {
        firstLine: [
          {
            drug: "Protección frente a humedad e irritantes",
            dose: "Evitar contacto prolongado con agua o detergentes; usar barrera y secar bien las manos",
            route: "Medidas locales",
            duration: "Hasta resolución y para prevenir recurrencias",
            note: "Es una dermatitis irritativa frecuente."
          }
        ],
        secondLine: [
          {
            drug: "Hidrocortisona tópica 1%",
            dose: "Aplicar capa fina cada 12 h como referencia de uso tópico",
            route: "Tópica",
            duration: "Curso corto según evaluación dermatológica",
            note: "La inflamación se trata localmente. Si hay infección fúngica confirmada, seleccionar antimicótico según etiología."
          }
        ],
        allergyAlternatives: [],
        notes: "Reserva antimicrobianos para infección secundaria demostrada. Reevalúa lesiones persistentes, unilaterales o atípicas.",
        source: "AAFP · Acute and Chronic Paronychia · Etiquetado de hidrocortisona tópica"
      }
    }
  ]
},

{
  id: 'panadizo',
  name: 'Panadizo / Felón Digital',
  aliases: ['panadizo', 'felon', 'felón digital', 'panadizo herpético', 'herpes dedo', 'infeccion pulpejo dedo', 'pulpejo dedo inflamado', 'whitlow', 'herpetic whitlow', 'panadizo bacteriano'],
  category: 'Piel / Tejidos Blandos',
  icon: '🤚',
  subtypes: [
    {
      id: "panadizo-bacteriano",
      name: "Bacteriano (Felón Digital — S. aureus)",
      context: "Infección del espacio pulpar distal del dedo (compartimento cerrado). Dolor pulsátil intenso + tensión + eritema + tumefacción del pulpejo. Puede progresar a osteomielitis o tendovaginitis.",
      treatment: {
        firstLine: [
          {
            drug: "Drenaje quirúrgico + Amoxicilina-Clavulánico",
            dose: "Cirugía local + AmoxiClav 875/125 mg c/12h VO",
            route: "Quirúrgico + VO",
            duration: "7-10 días (antibiótico)",
            note: "Drena si existe absceso. Tras drenaje adecuado, el antibiótico se reserva para celulitis, signos sistémicos u otro factor de riesgo."
          }
        ],
        secondLine: [
          {
            drug: "Clindamicina (si MRSA probable)",
            dose: "300 mg c/8h",
            route: "VO",
            duration: "7-10 días",
            note: "Si herida por mordedura, MRSA previo o no mejora con amox-clav."
          },
          {
            drug: "TMP/SMX",
            dose: "1DS c/12h",
            route: "VO",
            duration: "7-10 días",
            note: "Alternativa MRSA si clindamicina no disponible."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Cefalexina",
            allergyTo: "Amoxicilina (no severa)",
            dose: "500 mg c/6h",
            route: "VO",
            duration: "7-10 días"
          }
        ],
        notes: "Dolor con extensión pasiva y a lo largo de la vaina obliga a valorar tenosinovitis flexora y cirugía urgente.",
        source: "AAFP · Acute Hand Infections · IDSA 2014, infecciones de tejidos blandos"
      }
    },
    {
      id: "panadizo-herpetico",
      name: "Herpético (VHS-1/VHS-2 — Sanitarios, Niños)",
      context: "Vesículas dolorosas agrupadas en el pulpejo + edema + fiebre. Frecuente en dentistas, médicos, enfermeras (VHS-1 oral del paciente). Niños que se chupan los dedos. Diagnóstico clínico.",
      treatment: {
        firstLine: [
          {
            drug: "Aciclovir",
            dose: "400 mg c/8h",
            route: "VO",
            duration: "7-10 días",
            note: "Referencia extrapolada de pautas para VHS; valorar antiviral si inicio temprano, recurrencia o inmunosupresión."
          },
          {
            drug: "Valaciclovir",
            dose: "1g c/12h",
            route: "VO",
            duration: "7-10 días",
            note: "Alternativa más cómoda (2 tomas/día). Misma eficacia."
          }
        ],
        secondLine: [
          {
            drug: "Foscarnet",
            dose: "40 mg/kg c/8h",
            route: "IV",
            duration: "7-10 días",
            note: "Resistencia a aciclovir en inmunodeprimido (VIH con CD4 bajo, trasplante)."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Famciclovir",
            allergyTo: "Aciclovir/valaciclovir",
            dose: "250 mg c/8h",
            route: "VO",
            duration: "7-10 días"
          }
        ],
        notes: "Evita incisión y drenaje en panadizo herpético. Cubre las lesiones y orienta sobre contagio; si hay sobreinfección, reevalúa.",
        source: "AAFP · Acute Hand Infections, panadizo herpético · CDC, dosis de referencia de VHS"
      }
    }
  ]
},

{
  id: 'empiema-subdural',
  name: 'Empiema / Absceso Subdural o Epidural Intracraneal',
  aliases: ['empiema subdural', 'absceso subdural', 'empiema epidural', 'absceso epidural cerebral', 'empiema intracraneal', 'sinusitis complicada snc', 'focalidad neurologica fiebre sinusitis', 'coleccion intracraneal'],
  category: 'SNC',
  icon: '🧠',
  subtypes: [
    {
      id: "empiema-subdural-post-sinusitis",
      name: "Post-Sinusal / Post-Ótico (Origen Contiguo)",
      context: "Complicación grave de sinusitis frontal o mastoiditis. Jóvenes varones predominantemente. Fiebre + cefalea intensa + signos meníngeos + focalidad neurológica + convulsiones. TC/RMN urgente. Colección subdural o epidural hiperdensa.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + Metronidazol + Vancomicina",
            dose: "Ceftriaxona 2g c/12h IV + Metronidazol 500 mg c/8h IV + Vancomicina 15-20 mg/kg c/12h IV",
            route: "IV",
            duration: "4-8 semanas",
            note: "Referencia en adulto con función renal conservada. Verifica cultivos y concentraciones de vancomicina cuando se utilice."
          }
        ],
        secondLine: [
          {
            drug: "Meropenem + Vancomicina",
            dose: "Meropenem 2g c/8h + Vancomicina 15-20mg/kg c/12h IV",
            route: "IV",
            duration: "4-8 semanas",
            note: "Si MDR o no mejoría con la pauta inicial."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Levofloxacino + Metronidazol + Linezolid",
            allergyTo: "β-lactámicos (alergia severa)",
            dose: "Levo 750mg/d + Metro 500mg c/8h + Linezolid 600mg c/12h IV",
            route: "IV",
            duration: "4-8 semanas"
          }
        ],
        notes: "Urgencia neuroquirúrgica: coordina drenaje y microbiología sin demoras. La duración se individualiza según drenaje, cultivos, complicaciones y respuesta. La vía intraventricular corresponde a un escenario especializado de ventriculitis y no es una pauta rutinaria del empiema.",
        source: "Guía hospitalaria de infección intracraneal · ESCMID 2024, absceso cerebral como referencia anatómica relacionada · IDSA 2017 para ventriculitis asociada"
      }
    },
    {
      id: "empiema-subdural-postquirurgico",
      name: "Post-Quirúrgico / Post-Traumático",
      context: "Cirugía craneal, derivación ventricular, traumatismo craneoencefálico penetrante. S. aureus, S. epidermidis, Gram-negativos. Fiebre + disfunción de derivación + signos neurológicos.",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina + Cefepima",
            dose: "Vancomicina 15-20 mg/kg c/8-12h IV + Cefepima 2g c/8h IV",
            route: "IV",
            duration: "4-8 semanas",
            note: "Referencia en adulto con función renal conservada. Verifica cultivos y concentraciones de vancomicina cuando se utilice."
          },
          {
            drug: "Vancomicina + Meropenem",
            dose: "Vancomicina 15-20 mg/kg c/12h + Meropenem 2g c/8h IV",
            route: "IV",
            duration: "4-8 semanas",
            note: "Referencia en adulto con función renal conservada. Verifica cultivos y concentraciones de vancomicina cuando se utilice."
          }
        ],
        secondLine: [
          {
            drug: "+ Rifampicina",
            dose: "300-450 mg c/12h VO (añadir a pauta base)",
            route: "VO",
            duration: "4-8 semanas",
            note: "Añadir si S. aureus o SCN en infección de material protésico (derivación): penetración en biofilm y efecto sinérgico."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Linezolid + Aztreonam",
            allergyTo: "Vancomicina + cefalosporinas",
            dose: "Linezolid 600mg c/12h + Aztreonam 2g c/8h IV",
            route: "IV",
            duration: "4-8 semanas"
          }
        ],
        notes: "Urgencia neuroquirúrgica: coordina drenaje y microbiología sin demoras. La duración se individualiza según drenaje, cultivos, complicaciones y respuesta. La vía intraventricular corresponde a un escenario especializado de ventriculitis y no es una pauta rutinaria del empiema.",
        source: "Guía hospitalaria de infección intracraneal · ESCMID 2024, absceso cerebral como referencia anatómica relacionada · IDSA 2017 para ventriculitis asociada"
      }
    }
  ]
},

{
  id: 'trombosis-seno-cavernoso',
  name: 'Trombosis Séptica del Seno Cavernoso',
  aliases: ['trombosis seno cavernoso', 'seno cavernoso', 'oftalmoplejia fiebre', 'proptosis fiebre', 'trombosis septica', 'exoftalmos bilateral fiebre', 'cavernous sinus thrombosis', 'tsc'],
  category: 'SNC',
  icon: '🧠',
  subtypes: [
    {
      id: "tsc-sinusitis-dental",
      name: "Por Sinusitis / Dental (Origen Facial / Paranasal)",
      context: "Oftalmoplejía dolorosa + proptosis bilateral + edema periorbitario bilateral + fiebre alta + sepsis. Foco: sinusitis esfenoidal, etmoidal o dental. Triángulo peligroso de la cara. S. aureus (MRSA), Streptococcus, anaerobios. RMN cerebral + venografía urgente.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + metronidazol + vancomicina · ejemplo si el contexto lo requiere",
            dose: "Ceftriaxona 2 g cada 12 h + metronidazol 500 mg cada 8 h + vancomicina 15–20 mg/kg cada 8–12 h como referencia inicial",
            route: "IV",
            duration: "Individualizar según foco, cultivo y evolución",
            note: "Referencia de cobertura en infección intracraneal. Ajustar por función renal y monitorización."
          }
        ],
        secondLine: [
          {
            drug: "Vancomicina + Meropenem",
            dose: "Vancomicina 15-20mg/kg c/12h + Meropenem 2g c/8h IV",
            route: "IV",
            duration: "3-6 semanas",
            note: "Si MDR o sin mejoría en 48-72h."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Linezolid + Aztreonam + Metronidazol",
            allergyTo: "β-lactámicos (alergia severa)",
            dose: "Linezolid 600mg c/12h + Aztreonam 2g c/8h + Metro 500mg c/8h IV",
            route: "IV",
            duration: "3-6 semanas"
          }
        ],
        notes: "Urgencia multidisciplinaria para tratar el foco infeccioso y evaluar complicaciones orbitarias e intracraneales. La anticoagulación se individualiza según imagen, extensión y riesgo de sangrado.",
        source: "Guía institucional de trombosis séptica del seno cavernoso · UCSF IDMP, dosis de infección intracraneal"
      }
    }
  ]
},

{
  id: 'peritonitis-dialisis',
  name: 'Peritonitis en Diálisis Peritoneal',
  aliases: ['peritonitis dialisis peritoneal', 'dp peritonitis', 'peritoneal dialysis peritonitis', 'liquido turbio dialisis', 'infeccion dp', 'cateter tenckhoff infeccion', 'dpca peritonitis'],
  category: 'Gastrointestinal',
  icon: '🫘',
  subtypes: [
    {
      id: "peritonitis-dp-inicial",
      name: "Empírica Inicial (Gram+, Gram- y Hongos)",
      context: "Líquido de diálisis turbio + dolor abdominal + recuento de leucocitos en LP >100/µL (>50% PMN). La mayoría por S. epidermidis, S. aureus, Gram-. Diagnóstico: recuento celular + cultivo de LP (volumen grande en botella de hemocultivo).",
      treatment: {
        firstLine: [
          {
            drug: "Vancomicina IP + Ceftazidima IP (terapia empírica)",
            dose: "DP continua ambulatoria: vancomicina 15–30 mg/kg cada 5–7 días según protocolo y niveles; ceftazidima 1–1,5 g cada 24 h con permanencia larga",
            route: "Intraperitoneal (IP)",
            duration: "14-21 días según patógeno",
            note: "Ejemplo intermitente para DP continua ambulatoria. DP automatizada y permanencias cortas tienen esquemas distintos. Coordina con nefrología."
          }
        ],
        secondLine: [
          {
            drug: "Cefalotina IP + Ceftazidima IP (zonas baja prevalencia MRSA)",
            dose: "Cefalotina 500 mg/L en cada intercambio (mantenimiento) o 1g/L en primer intercambio + Ceftazidima 1g/L",
            route: "IP",
            duration: "14-21 días",
            note: "Alternativa a vancomicina si baja prevalencia de MRSA en el centro. Preferida en guías internacionales para preservar vancomicina."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Gentamicina IP (si alergia cefalosporinas)",
            allergyTo: "Cefalosporinas",
            dose: "0.6 mg/kg/bolsa una vez al día",
            route: "IP",
            duration: "14-21 días",
            note: "Precaución en pacientes con función renal residual: ototoxicidad y nefrotoxicidad."
          }
        ],
        notes: "Obtén cultivo de efluente e inicia cobertura para grampositivos y gramnegativos según protocolo local. La vía intraperitoneal es preferida salvo sepsis sistémica. La retirada del catéter depende de patógeno y respuesta; en hongos se recomienda retirada inmediata.",
        source: "ISPD 2022 · Peritonitis asociada a diálisis peritoneal, tabla 5"
      }
    },
    {
      id: "peritonitis-dp-dirigida",
      name: "Dirigida por Cultivo (S. aureus / Gram- / Candida)",
      context: "Tratamiento específico una vez disponible el cultivo del líquido peritoneal (48-72h).",
      treatment: {
        firstLine: [
          {
            drug: "Cefazolina · S. aureus sensible",
            dose: "15 mg/kg cada 24 h en permanencia larga (intermitente), o carga 500 mg/L y mantenimiento 125 mg/L en intercambios (continuo)",
            route: "Intraperitoneal",
            duration: "3 semanas",
            note: "Referencia ISPD. Adaptar a modalidad y protocolo."
          },
          {
            drug: "Vancomicina IP (S. aureus MRSA / SCN resistente)",
            dose: "15-30 mg/kg IP cada 5-7 días (ajustar por niveles)",
            route: "IP",
            duration: "21 días",
            note: "La dosis intermitente mostrada corresponde a DP continua ambulatoria. Monitorizar según modalidad y niveles."
          },
          {
            drug: "Ceftazidima IP (P. aeruginosa)",
            dose: "1-1.5 g/bolsa una vez al día",
            route: "IP",
            duration: "21 días",
            note: "En Pseudomonas, ISPD recomienda dos agentes activos con mecanismos distintos durante 3 semanas. Individualiza según cultivo, sitio del catéter y respuesta."
          }
        ],
        secondLine: [
          {
            drug: "Micafungina IV + Retirada del Catéter (Candida)",
            dose: "Micafungina 100-150 mg/día IV",
            route: "IV",
            duration: "14 días desde hemocultivo/LP negativo",
            note: "Candida peritonitis: RETIRAR CATÉTER INMEDIATAMENTE. Fluconazol 400mg/d si C. albicans sensible y estable."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Imipenem/Cilastatina IP (Gram- multirresistente)",
            allergyTo: "Ceftazidima (resistencia)",
            dose: "250 mg/L en intercambios prolongados",
            route: "IP",
            duration: "21 días"
          }
        ],
        notes: "La duración depende del patógeno y la evolución. Si hay hongos, retira el catéter con urgencia. Reevalúa infecciones refractarias o asociadas al túnel con nefrología.",
        source: "ISPD 2022 · Peritonitis asociada a diálisis peritoneal, tabla 5 y tratamiento dirigido"
      }
    }
  ]
}

]; // fin ANTIBIOTIC_DATA_MISC
