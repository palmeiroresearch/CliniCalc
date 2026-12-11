// ============================================
// CLINICALC — GUÍA ANTIBIÓTICA
// ITS Adicionales + VIH Oportunistas (4)
// Fuentes: CDC STI 2021 · DHHS OI Guidelines 2024 · WHO · IDSA · Sanford Guide 2024
// ============================================

const ANTIBIOTIC_DATA_ITS2 = [

{
  id: 'tricomoniasis',
  name: 'Tricomoniasis',
  aliases: ['tricomoniasis', 'trichomonas', 'trichomonas vaginalis', 'protozoo vaginal', 'its protozoo', 'flujo vaginal maloliente', 'vulvovaginitis'],
  category: 'ITS',
  icon: '🦠',
  subtypes: [
    {
      id: "tricomoniasis-adulto",
      name: "Adulto No Embarazada",
      context: "ITS más prevalente a nivel mundial. Flujo vaginal espumoso amarillo-verdoso + prurito + eritema vulvar. Puede ser asintomática (50-70%). Diagnóstico: microscopía en fresco, NAAT o test rápido Ag.",
      treatment: {
        firstLine: [
          {
            drug: "Metronidazol · mujeres",
            dose: "500 mg cada 12 h",
            route: "VO",
            duration: "7 días",
            note: "Pauta preferida CDC para mujeres."
          },
          {
            drug: "Metronidazol · hombres",
            dose: "2 g una vez",
            route: "VO",
            duration: "Dosis única",
            note: "Pauta CDC para hombres. La OMS 2024 favorece el esquema de 7 días en adultos cuando es factible."
          }
        ],
        secondLine: [
          {
            drug: "Tinidazol",
            dose: "2 g una vez",
            route: "VO",
            duration: "Dosis única",
            note: "Alternativa CDC fuera de embarazo."
          }
        ],
        allergyAlternatives: [],
        notes: "Trata parejas, evita relaciones hasta completar tratamiento y resolver síntomas, y realiza pruebas de otras ITS. En mujeres sexualmente activas, CDC recomienda repetir la prueba alrededor de 3 meses.",
        source: "CDC · STI Treatment Guidelines, tricomoniasis · OMS 2024, recomendaciones de tratamiento"
      }
    },
    {
      id: "tricomoniasis-embarazo",
      name: "Embarazo",
      context: "Asociada a parto prematuro, rotura prematura de membranas y bajo peso al nacer. Tratar siempre. Segura en todos los trimestres.",
      treatment: {
        firstLine: [
          {
            drug: "Metronidazol",
            dose: "500 mg cada 12 h",
            route: "VO",
            duration: "7 días",
            note: "Pauta para mujeres, incluidas gestantes sintomáticas, con evaluación obstétrica."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Evaluar y tratar en cualquier trimestre si hay síntomas. Evitar tinidazol durante el embarazo. Coordina el manejo de las parejas.",
        source: "CDC · STI Treatment Guidelines, tricomoniasis · OMS 2024, recomendaciones de tratamiento"
      }
    }
  ]
},

{
  id: 'eip-pid',
  name: 'Enfermedad Inflamatoria Pélvica (EIP / PID)',
  aliases: ['eip', 'pid', 'enfermedad inflamatoria pelvica', 'salpingitis', 'endometritis', 'anexitis', 'dolor pelvico fiebre mujer', 'infeccion pelvica', 'dolor adnexal'],
  category: 'ITS',
  icon: '🦠',
  subtypes: [
    {
      id: "eip-leve-ambulatoria",
      name: "Leve-Moderada — Ambulatoria",
      context: "Dolor pélvico bilateral + dolor a la movilización cervical + fiebre ≤38.5°C + flujo vaginal purulento. Sin criterios de hospitalización. N. gonorrhoeae, C. trachomatis, anaerobios y flora vaginal.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + Doxiciclina + Metronidazol",
            dose: "Ceftriaxona 500 mg IM dosis única + Doxiciclina 100 mg c/12h VO + Metronidazol 500 mg c/12h VO",
            route: "IM + VO",
            duration: "14 días (doxiciclina + metronidazol)",
            note: "Si gonorrea documentada y peso >150 kg, CDC usa ceftriaxona 1 g IM."
          },
          {
            drug: "Cefoxitina + probenecid + doxiciclina + metronidazol",
            dose: "Cefoxitina 2 g IM + probenecid 1 g VO una vez; doxiciclina 100 mg y metronidazol 500 mg cada 12 h VO",
            route: "IM + VO",
            duration: "14 días de doxiciclina y metronidazol",
            note: "Alternativa si no hay ceftriaxona disponible"
          }
        ],
        secondLine: [
          {
            drug: "Levofloxacino + Metronidazol",
            dose: "Levofloxacino 500 mg/día + Metronidazol 500 mg c/12h",
            route: "VO",
            duration: "14 días",
            note: "Solo si descartada gonorrea resistente a fluoroquinolonas (resistencia >5% en muchas regiones — usar con precaución)"
          }
        ],
        allergyAlternatives: [
          {
            drug: "Azitromicina + Metronidazol",
            allergyTo: "Doxiciclina + cefalosporinas (embarazo o intolerancia)",
            dose: "Azitromicina 1g VO/sem × 2 sem + Metronidazol 500 mg c/12h × 14 días",
            route: "VO",
            duration: "14 días",
            note: "Evidencia limitada — solo si no hay alternativa"
          }
        ],
        notes: "Revisión en 72h obligatoria para confirmar mejoría. Ausencia de mejora = hospitalizar. Tratar siempre a la pareja sexual de los últimos 60 días. Descartar DIU como foco (no siempre retirar — valorar individualmente). Cribado VIH y otras ITS.",
        source: "CDC · STI Treatment Guidelines, enfermedad inflamatoria pélvica"
      }
    },
    {
      id: "eip-grave-hospitalaria",
      name: "Grave — Hospitalaria (fiebre >38.5°C, absceso, peritonitis, fracaso ambulatorio)",
      context: "Criterios de hospitalización: fiebre alta, absceso tubo-ovárico, náuseas/vómitos que impiden VO, fracaso del tratamiento ambulatorio, embarazo, incapacidad de descartar urgencia quirúrgica.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + doxiciclina + metronidazol",
            dose: "Ceftriaxona 1 g cada 24 h IV; doxiciclina 100 mg cada 12 h VO/IV; metronidazol 500 mg cada 12 h VO/IV",
            route: "IV y VO según componente",
            duration: "14 días en total",
            note: "Tras mejoría clínica, continuar doxiciclina y metronidazol por VO si es apropiado."
          },
          {
            drug: "Cefoxitina + Doxiciclina",
            dose: "Cefoxitina 2g c/6h IV + Doxiciclina 100 mg c/12h IV/VO",
            route: "IV",
            duration: "Hasta 24h afebril y mejoría clínica → completar 14 días VO",
            note: "Estándar de referencia. Cambio a doxiciclina VO al mejorar — misma eficacia que IV."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Reevalúa la mejoría y la transición oral. Si hay absceso tubo-ovárico, mantiene cobertura anaerobia al completar los 14 días y considera observación intrahospitalaria.",
        source: "CDC · STI Treatment Guidelines, enfermedad inflamatoria pélvica"
      }
    }
  ]
},

{
  id: 'absceso-tubo-ovarico',
  name: 'Absceso Tubo-Ovárico (ATO)',
  aliases: ['absceso tubo-ovarico', 'ato', 'absceso ovarico', 'absceso pelvico femenino', 'absceso anexial', 'piosalpinx', 'tubo ovarico'],
  category: 'ITS',
  icon: '🦠',
  subtypes: [
    {
      id: "ato-medico",
      name: "Médico — Sin Rotura (ATO íntegro)",
      context: "Complicación grave de EIP. Masa anexial con fiebre alta + leucocitosis + dolor pélvico intenso. Diagnóstico por ECO o TC. La mayoría responden al tratamiento médico sin cirugía.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + doxiciclina + metronidazol",
            dose: "Ceftriaxona 1 g cada 24 h IV; doxiciclina 100 mg cada 12 h VO/IV; metronidazol 500 mg cada 12 h VO/IV",
            route: "IV y VO según componente",
            duration: "14 días en total",
            note: "Tras mejoría clínica, continuar doxiciclina y metronidazol por VO si es apropiado."
          },
          {
            drug: "Ampicilina/sulbactam + doxiciclina",
            dose: "Ampicilina/sulbactam 3 g cada 6 h IV + doxiciclina 100 mg cada 12 h VO/IV",
            route: "IV y VO según componente",
            duration: "14 días en total según transición",
            note: "Alternativa CDC en absceso tubo-ovárico. Mantén cobertura anaerobia en la transición."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Observación intrahospitalaria inicial. Si no hay mejoría o hay deterioro, reevalúa para drenaje y control del foco.",
        source: "CDC · STI Treatment Guidelines, enfermedad inflamatoria pélvica"
      }
    },
    {
      id: "ato-roto",
      name: "Roto / Peritonitis Pélvica — Urgencia Quirúrgica",
      context: "Rotura del ATO con peritonitis generalizada. Dolor súbito intenso + sepsis + abdomen en tabla. Mortalidad significativa sin intervención urgente.",
      treatment: {
        firstLine: [
          {
            drug: "Ceftriaxona + doxiciclina + metronidazol",
            dose: "Ceftriaxona 1 g cada 24 h IV; doxiciclina 100 mg cada 12 h VO/IV; metronidazol 500 mg cada 12 h VO/IV",
            route: "IV y VO según componente",
            duration: "14 días en total",
            note: "Tras mejoría clínica, continuar doxiciclina y metronidazol por VO si es apropiado."
          }
        ],
        secondLine: [],
        allergyAlternatives: [],
        notes: "Rotura con peritonitis es una urgencia de control del foco: coordina ginecología/cirugía y adapta antimicrobianos al protocolo de sepsis abdominal.",
        source: "CDC · STI Treatment Guidelines, enfermedad inflamatoria pélvica · Surviving Sepsis Campaign 2026",
        firstLineTitle: "Referencia para fase inicial · adaptar al cuadro intraabdominal"
      }
    }
  ]
},

{
  id: 'vih-infecciones-oportunistas',
  name: 'VIH — Infecciones Oportunistas',
  aliases: ['vih', 'hiv', 'sida', 'aids', 'infecciones oportunistas', 'cd4', 'inmunodeficiencia', 'toxoplasmosis', 'pcp', 'pneumocystis', 'criptococo', 'cmv', 'mac', 'mycobacterium avium', 'candida esofagica', 'oportunista vih'],
  category: 'Inmunocomprometido',
  icon: '🧬',
  subtypes: [
    {
      id: "vih-toxoplasmosis",
      name: "Toxoplasmosis Cerebral (CD4 <100/µL)",
      context: "Cefalea + fiebre + focalidad neurológica + convulsiones en paciente VIH con CD4 <100. RMN: lesiones en anillo múltiples. Diagnóstico presuntivo si Ag Toxoplasma+ y respuesta al tratamiento en 10-14d.",
      treatment: {
        firstLine: [
          {
            drug: "Pirimetamina + sulfadiazina + ácido folínico",
            dose: "Pirimetamina 200 mg de carga. Si ≤60 kg: 50 mg/día + sulfadiazina 1 g cada 6 h. Si >60 kg: 75 mg/día + sulfadiazina 1,5 g cada 6 h. Añadir ácido folínico 10–25 mg/día",
            route: "VO",
            duration: "Inducción al menos 6 semanas, luego mantenimiento",
            note: "El ácido folínico es parte de la pauta. Ajustar según función renal y toxicidad."
          },
          {
            drug: "Trimetoprim/sulfametoxazol",
            dose: "5 mg/kg de TMP + 25 mg/kg de SMX por dosis cada 12 h",
            route: "IV/VO",
            duration: "Inducción al menos 6 semanas",
            note: "Pauta preferida alternativa en NIH. Ajustar función renal."
          }
        ],
        secondLine: [
          {
            drug: "Pirimetamina + clindamicina + ácido folínico",
            dose: "Pirimetamina y ácido folínico según pauta por peso; clindamicina 600 mg cada 6 h",
            route: "IV/VO",
            duration: "Al menos 6 semanas",
            note: "Alternativa ante intolerancia a sulfadiazina. Requiere profilaxis separada de Pneumocystis si está indicada."
          }
        ],
        allergyAlternatives: [],
        notes: "Valora respuesta clínica y por imagen y planifica mantenimiento tras inducción. Si se usó TMP/SMX, la guía NIH recoge 160/800 mg cada 12 h para mantenimiento. Limita corticoides a efecto de masa o edema con indicación clínica; coordina inicio de TAR.",
        source: "NIH · Guía vigente de infecciones oportunistas en adultos y adolescentes con VIH · Toxoplasmosis, revisión de noviembre de 2026"
      }
    },
    {
      id: "vih-pcp",
      name: "Pneumocystis jirovecii (PCP) (CD4 <200/µL)",
      context: "Disnea progresiva + tos seca + fiebre subaguda en semanas. Rx tórax: infiltrados intersticiales bilaterales. LDH elevada. SatO2 puede ser normal en reposo pero cae con el ejercicio (prueba del pasillo).",
      treatment: {
        firstLine: [
          {
            drug: "TMP/SMX",
            dose: "15-20 mg/kg/día (parte TMP) en 3-4 dosis",
            route: "IV (grave) o VO (leve)",
            duration: "21 días",
            note: "Pauta sobre el componente TMP. En enfermedad moderada a grave se prefiere IV inicialmente. Ajustar por función renal."
          }
        ],
        secondLine: [
          {
            drug: "Pentamidina isetionato",
            dose: "4 mg/kg/día IV",
            route: "IV",
            duration: "21 días",
            note: "Si alergia o fracaso a TMP/SMX. Hipoglucemia, hipotensión, nefrotoxicidad — monitorizar."
          },
          {
            drug: "Atovaquona",
            dose: "750 mg c/12h con comida grasa",
            route: "VO",
            duration: "21 días",
            note: "Solo formas LEVES. No usar si PaO2 <60 mmHg."
          },
          {
            drug: "Primaquina + Clindamicina",
            dose: "Primaquina 30 mg/día + Clindamicina 600-900 mg c/6-8h IV",
            route: "IV/VO",
            duration: "21 días",
            note: "Alternativa razonable si alergia a sulfonamidas. Descartar déficit G6PD antes de primaquina."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Atovaquona",
            allergyTo: "TMP/SMX + pentamidina (formas leves)",
            dose: "750 mg c/12h",
            route: "VO",
            duration: "21 días"
          }
        ],
        notes: "En enfermedad moderada a grave (PaO₂ en aire ambiente <70 mmHg o gradiente A–a ≥35 mmHg), añadir prednisona: 40 mg VO cada 12 h días 1–5, 40 mg cada 24 h días 6–10 y 20 mg cada 24 h días 11–21. Iniciar idealmente dentro de 72 h. NIH recomienda iniciar TAR dentro de 2 semanas cuando sea posible.",
        source: "NIH · Guía vigente de infecciones oportunistas en adultos y adolescentes con VIH · Pneumocystis, revisión de noviembre de 2026"
      }
    },
    {
      id: "vih-criptococosis",
      name: "Criptococosis Meníngea (CD4 <100/µL)",
      context: "Meningitis subaguda (semanas) con cefalea + fiebre ± signos meníngeos. LCR: pleocitosis mínima, glucosa baja, tinta china+ (50-80%), Ag Cryptococcus+. La presión de apertura elevada es clave.",
      treatment: {
        firstLine: [
          {
            drug: "Anfotericina B liposomal + Flucitosina",
            dose: "AnfB liposomal 3-4 mg/kg/día IV + Flucitosina 25 mg/kg c/6h VO",
            route: "IV + VO",
            duration: "2 semanas inducción",
            note: "Inducción de referencia en entornos donde se incluye monitorización diaria; ajustar flucitosina por función renal."
          }
        ],
        secondLine: [
          {
            drug: "Anfotericina B liposomal en dosis única + flucitosina + fluconazol · esquema OMS",
            dose: "Anfotericina B liposomal 10 mg/kg IV una vez el día 1 + flucitosina 25 mg/kg VO cada 6 h + fluconazol 1200 mg VO cada 24 h",
            route: "IV y VO",
            duration: "14 días de flucitosina y fluconazol",
            note: "Opción de inducción recomendada por OMS en su contexto. El esquema depende de disponibilidad y respuesta."
          }
        ],
        allergyAlternatives: [],
        notes: "Mide la presión de apertura y realiza punciones terapéuticas si están indicadas. Tras inducción, NIH usa fluconazol 800 mg/día inicialmente en consolidación y 200 mg/día en mantenimiento; individualiza reducción y suspensión según cultivos y respuesta a TAR. Suele diferirse TAR 4–6 semanas en meningitis criptocócica.",
        source: "NIH · Guía vigente de infecciones oportunistas en adultos y adolescentes con VIH · Criptococosis · OMS 2022, criptococosis asociada al VIH"
      }
    },
    {
      id: "vih-cmv",
      name: "CMV — Retinitis (CD4 <50/µL)",
      context: "Disminución de visión unilateral + miodesopsias + escotomas. Fondo de ojo: exudados blanquecinos con hemorragias perivasculares (\"queso con tomate\"). También: colitis, esofagitis, encefalitis.",
      treatment: {
        firstLine: [
          {
            drug: "Valganciclovir",
            dose: "900 mg c/12h",
            route: "VO",
            duration: "14-21 días (inducción) → 900 mg/día mantenimiento",
            note: "Ajustar según función renal. Seguimiento oftalmológico."
          },
          {
            drug: "Ganciclovir",
            dose: "5 mg/kg c/12h",
            route: "IV",
            duration: "14-21 días → valganciclovir 900mg/d VO mantenimiento",
            note: "Opción IV inicial según gravedad y absorción; ajustar por función renal."
          }
        ],
        secondLine: [
          {
            drug: "Foscarnet",
            dose: "60 mg/kg c/8h o 90 mg/kg c/12h IV",
            route: "IV",
            duration: "14-21 días → mantenimiento 90-120 mg/kg/día",
            note: "Si resistencia a ganciclovir (UL97 mutación) o mielotoxicidad grave. Nefrotóxico — hidratación 1L SF antes de cada dosis."
          },
          {
            drug: "Cidofovir",
            dose: "5 mg/kg IV semanal × 2 → quincenal",
            route: "IV",
            duration: "Individualizado",
            note: "Tercera línea. Alta nefrotoxicidad — siempre con probenecid e hidratación intensa."
          }
        ],
        allergyAlternatives: [
          {
            drug: "Foscarnet",
            allergyTo: "Ganciclovir (neutropenia severa)",
            dose: "90 mg/kg c/12h IV",
            route: "IV",
            duration: "14-21 días"
          }
        ],
        notes: "En retinitis inmediatamente amenazante para la visión, NIH contempla añadir ganciclovir intravítreo 2 mg por inyección o foscarnet 2,4 mg por inyección, con oftalmología, además de la terapia sistémica. Las pautas para colitis y enfermedad del SNC son distintas.",
        source: "NIH · Guía vigente de infecciones oportunistas en adultos y adolescentes con VIH · Citomegalovirus, revisión de noviembre de 2026"
      }
    },
    {
      id: "vih-mac",
      name: "MAC — Mycobacterium avium Complex (CD4 <50/µL)",
      context: "Fiebre prolongada + sudoración nocturna + pérdida de peso + diarrea + hepatoesplenomegalia + adenopatías. Hemocultivos en micobacterias (confirmación). LDH y FA elevadas.",
      treatment: {
        firstLine: [
          {
            drug: "Claritromicina + etambutol",
            dose: "Claritromicina 500 mg cada 12 h + etambutol 15 mg/kg cada 24 h",
            route: "VO",
            duration: "Al menos 12 meses y hasta cumplir criterios de suspensión",
            note: "Pauta preferida. Comprueba susceptibilidad a macrólidos e interacciones."
          },
          {
            drug: "Azitromicina + etambutol",
            dose: "Azitromicina 500–600 mg cada 24 h + etambutol 15 mg/kg cada 24 h",
            route: "VO",
            duration: "Al menos 12 meses",
            note: "Alternativa si las interacciones o la tolerancia impiden claritromicina."
          }
        ],
        secondLine: [
          {
            drug: "Rifabutina · adición en casos seleccionados",
            dose: "300 mg cada 24 h, con ajuste por interacciones",
            route: "VO",
            duration: "Según indicación y evolución",
            note: "Valorar en enfermedad grave o con alto riesgo de resistencia. Revisar TAR y toxicidad."
          }
        ],
        allergyAlternatives: [],
        notes: "Si no recibe TAR eficaz, NIH recomienda iniciarlo cuanto antes, preferiblemente al mismo tiempo que el tratamiento de MAC. No se indica profilaxis primaria si inicia TAR eficaz de inmediato. Ajusta según susceptibilidad.",
        source: "NIH · Guía vigente de infecciones oportunistas en adultos y adolescentes con VIH · MAC diseminado, revisión de noviembre de 2026"
      }
    },
    {
      id: "vih-candida-esofagica",
      name: "Candidiasis Esofágica (CD4 <100/µL)",
      context: "Disfagia + odinofagia ± muguet oral. Diagnóstico clínico si muguet concomitante + respuesta a fluconazol en 48-72h (sin endoscopia). Endoscopia si no mejora o incierto.",
      treatment: {
        firstLine: [
          {
            drug: "Fluconazol",
            dose: "200 mg el primer día; luego 100–200 mg cada 24 h, hasta 400 mg/día según el caso",
            route: "VO/IV",
            duration: "14–21 días",
            note: "Pauta preferida. Ajusta por función renal e interacciones."
          }
        ],
        secondLine: [
          {
            drug: "Micafungina",
            dose: "150 mg cada 24 h",
            route: "IV",
            duration: "14–21 días",
            note: "Alternativa si no tolera o no puede recibir fluconazol."
          }
        ],
        allergyAlternatives: [],
        notes: "La candidiasis esofágica requiere tratamiento sistémico. Si no responde, reevalúa el diagnóstico y la susceptibilidad, en vez de cambiar por número de episodios.",
        source: "NIH · Guía vigente de infecciones oportunistas en adultos y adolescentes con VIH · Candidiasis mucocutánea y esofágica"
      }
    }
  ]
}

]; // fin ANTIBIOTIC_DATA_ITS2
