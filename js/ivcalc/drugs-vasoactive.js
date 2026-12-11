// ============================================
// CLINICALC IV CALCULATOR — FÁRMACOS VASOACTIVOS
// Vasopresores, Inotrópicos, Vasodilatadores, Mixtos (12)
// ============================================

const DRUGS_VASOACTIVE = [

// === VASOPRESORES ===
{
  id: 'norepinefrina',
  name: 'Norepinefrina',
  category: 'Vasopresores',
  weightBased: true,
  defaultAmount: 4, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg', 'µg'],
  doseUnits: ['µg/kg/min', 'µg/kg/hr', 'µg/min'],
  indications: [
    {
      name: 'Shock Séptico',
      doseStart: 0.1, doseMin: 0.01, doseMax: 3.0, doseUnit: 'µg/kg/min',
      pearl: 'Surviving Sepsis Campaign 2026 recomienda norepinefrina como primera línea habitual en shock séptico. Si se requieren dosis crecientes, sugiere añadir vasopresina. Si la PAM sigue inadecuada con ambas, sugiere añadir epinefrina. Confirma la concentración de norepinefrina base en la etiqueta.',
      alert: null
    },
    {
      name: 'Shock Distributivo / Vasodilatador',
      doseStart: 0.05, doseMin: 0.01, doseMax: 2.0, doseUnit: 'µg/kg/min',
      pearl: 'Incluye shock anafiláctico refractario a epinefrina IM, síndrome de shock tóxico y shock neurógeno. La vasoconstricción α1 restaura el tono vascular perdido. Verificar siempre volemia antes de escalar la dosis.',
      alert: null
    },
    {
      name: 'Hipotensión Perioperatoria',
      doseStart: 0.05, doseMin: 0.01, doseMax: 0.5, doseUnit: 'µg/kg/min',
      pearl: 'Alternativa a la fenilefrina cuando se desea preservar el efecto inotrópico β1 leve. En hipotensión por anestesia espinal o epidural, corregir la hipovolemia simultáneamente para no enmascarar el origen.',
      alert: null
    }
  ]
},

{
  id: 'vasopresina',
  name: 'Vasopresina',
  category: 'Vasopresores',
  weightBased: false,
  defaultAmount: 20, defaultAmountUnit: 'UI', defaultVolume: 100,
  defaultDoseUnit: 'UI/min',
  amountUnits: ['UI'],
  doseUnits: ['UI/min', 'UI/hr'],
  indications: [
    {
      name: 'Shock Séptico Refractario (coadyuvante)',
      doseStart: 0.03, doseMin: 0.01, doseMax: 0.04, doseUnit: 'UI/min',
      pearl: 'Coadyuvante en shock séptico cuando aumentan los requerimientos de norepinefrina (SSC 2026). El rango mostrado es una referencia de la ficha. Confirma el protocolo institucional y la presentación disponible.',
      alert: 'Verifica si la orden está en UI/min o UI/h. Vigila los efectos isquémicos y hemodinámicos.'
    },
    {
      name: 'Vasodilatación Refractaria Postcirugía Cardíaca',
      doseStart: 0.03, doseMin: 0.01, doseMax: 0.04, doseUnit: 'UI/min',
      pearl: 'La depleción endógena de vasopresina es frecuente tras circulación extracorpórea (CEC). Particularmente útil en vasodilatación refractaria poscardiotomía donde los receptores adrenérgicos pueden estar desensibilizados.',
      alert: null
    }
  ]
},

{
  id: 'fenilefrina',
  name: 'Fenilefrina',
  category: 'Vasopresores',
  weightBased: true,
  defaultAmount: 10, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg', 'µg'],
  doseUnits: ['µg/kg/min', 'µg/min'],
  indications: [
    {
      name: 'Hipotensión sin Taquicardia (perioperatorio)',
      doseStart: 1.0, doseMin: 0.5, doseMax: 6.0, doseUnit: 'µg/kg/min',
      pearl: 'Agonista α1 puro — eleva la PA sin efecto inotrópico ni cronotrópico, lo que puede causar bradicardia refleja. Primera opción en hipotensión perioperatoria con taquicardia o en cardiomiopatía obstructiva (HOCM) donde el inotropismo está contraindicado.',
      alert: null
    },
    {
      name: 'Hipotensión por Anestesia Espinal',
      doseStart: 50, doseMin: 25, doseMax: 100, doseUnit: 'µg/min',
      pearl: 'Estrategia profiláctica validada en cesárea bajo anestesia espinal. La bradicardia refleja es más frecuente que con vasopresina. Si la FC cae <50 lpm durante la infusión, reducir dosis o considerar efedrina.',
      alert: null
    }
  ]
},

{
  id: 'metaraminol',
  name: 'Metaraminol',
  category: 'Vasopresores',
  weightBased: false,
  defaultAmount: 10, defaultAmountUnit: 'mg', defaultVolume: 100,
  defaultDoseUnit: 'mg/hr',
  amountUnits: ['mg'],
  doseUnits: ['mg/hr', 'µg/min'],
  indications: [
    {
      name: 'Hipotensión Perioperatoria',
      doseStart: 1.0, doseMin: 0.5, doseMax: 5.0, doseUnit: 'mg/hr',
      pearl: 'Simpaticomimético de acción directa e indirecta (libera norepinefrina endógena). La tolerancia puede desarrollarse en infusiones prolongadas por agotamiento de las reservas de catecolaminas. Preferir bolos intermitentes (0.5-2 mg IV) sobre infusión continua en muchos contextos perioperatorios.',
      alert: null
    }
  ]
},

// === INOTRÓPICOS ===
{
  id: 'dobutamina',
  name: 'Dobutamina',
  category: 'Inotrópicos',
  weightBased: true,
  defaultAmount: 250, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg'],
  doseUnits: ['µg/kg/min'],
  indications: [
    {
      name: 'Shock Cardiogénico',
      doseStart: 5.0, doseMin: 2.5, doseMax: 20.0, doseUnit: 'µg/kg/min',
      pearl: 'Inotrópico para pacientes seleccionados con bajo gasto e hipoperfusión. La presión arterial puede subir o bajar y existe riesgo de taquiarritmias. Referencia de dosis: AHA/ACC/HFSA 2022, tabla 20.',
      alert: null
    },
    {
      name: 'IC Aguda Descompensada',
      doseStart: 3.0, doseMin: 2.5, doseMax: 20.0, doseUnit: 'µg/kg/min',
      pearl: 'La indicación depende de la perfusión y del contexto hemodinámico. Vigila presión, frecuencia y ECG. Referencia de dosis: AHA/ACC/HFSA 2022, tabla 20.',
      alert: null
    }
  ]
},

{
  id: 'dopamina',
  name: 'Dopamina',
  category: 'Inotrópicos',
  weightBased: true,
  defaultAmount: 200, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg'],
  doseUnits: ['µg/kg/min'],
  indications: [
    {
      name: 'Bradicardia sintomática con pulso',
      doseStart: 5.0, doseMin: 5.0, doseMax: 20.0, doseUnit: 'µg/kg/min',
      pearl: 'AHA 2025: si la bradicardia con compromiso hemodinámico no responde a atropina, considerar marcapasos transcutáneo y/o infusión de dopamina o epinefrina según el contexto.',
      alert: null
    },
    {
      name: 'Efecto Vasopresor α (>10 µg/kg/min)',
      doseStart: 10.0, doseMin: 10.0, doseMax: 20.0, doseUnit: 'µg/kg/min',
      pearl: 'La norepinefrina es superior a la dopamina como vasopresor en shock séptico con menor tasa de arritmias y menor mortalidad (De Backer et al., NEJM 2010). La dopamina vasoactiva se reserva para casos seleccionados (bradicardia concomitante, sin acceso a norepinefrina).',
      alert: '⚠️ "Dosis renal" de dopamina (1-3 µg/kg/min) es un concepto OBSOLETO — estudios controlados demuestran que no previene ni trata la IRA. No usar con ese fin (Guías Surviving Sepsis 2021, KDIGO 2023).'
    }
  ]
},

{
  id: 'milrinona',
  name: 'Milrinona',
  category: 'Inotrópicos',
  weightBased: true,
  defaultAmount: 20, defaultAmountUnit: 'mg', defaultVolume: 100,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg'],
  doseUnits: ['µg/kg/min'],
  indications: [
    {
      name: 'IC Avanzada Refractaria a Catecolaminas',
      doseStart: 0.375, doseMin: 0.375, doseMax: 0.75, doseUnit: 'µg/kg/min',
      pearl: 'Referencia de mantenimiento del etiquetado. La insuficiencia renal prolonga la eliminación y puede requerir una tasa de mantenimiento inferior a la referencia.',
      alert: 'Esta calculadora hace la conversión de una orden. Verifica el ajuste renal y el monitorizado de presión y ritmo.'
    },
    {
      name: 'Puente a Trasplante / DAVI',
      doseStart: 0.5, doseMin: 0.375, doseMax: 0.75, doseUnit: 'µg/kg/min',
      pearl: 'La selección como puente corresponde al equipo de insuficiencia cardíaca avanzada. Verifica función renal, presión arterial, electrolitos y ritmo.',
      alert: 'La insuficiencia renal puede requerir una tasa de mantenimiento inferior a la referencia.'
    }
  ]
},

{
  id: 'levosimendan',
  name: 'Levosimendan',
  category: 'Inotrópicos',
  weightBased: true,
  defaultAmount: 12.5, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg'],
  doseUnits: ['µg/kg/min'],
  indications: [
    {
      name: 'IC Aguda Descompensada',
      doseStart: 0.1, doseMin: 0.05, doseMax: 0.2, doseUnit: 'µg/kg/min',
      pearl: 'Sensibilizador al calcio — mejora la contractilidad sin aumentar el consumo de O₂ miocárdico (ventaja sobre catecolaminas). Vida media del metabolito activo OR-1896 es de 80h → efecto hemodinámico persiste 7-9 días post-infusión. Infusión estándar: 24 horas.',
      alert: null
    }
  ]
},

// === VASODILATADORES ===
{
  id: 'nitroprusiato',
  name: 'Nitroprusiato de Sodio',
  category: 'Vasodilatadores',
  weightBased: true,
  defaultAmount: 50, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg'],
  doseUnits: ['µg/kg/min'],
  indications: [
    {
      name: 'Crisis Hipertensiva Severa',
      doseStart: 0.5, doseMin: 0.3, doseMax: 10.0, doseUnit: 'µg/kg/min',
      pearl: 'Requiere monitorización continua de la presión arterial. El riesgo de toxicidad por cianuro aumenta con la tasa de infusión y puede aparecer precozmente. Verifica la protección de la luz, el límite de tiempo y el ajuste renal de la presentación utilizada.',
      alert: 'El extremo superior del intervalo no es una tasa de mantenimiento. El concentrado consultado limita la tasa máxima a 10 minutos.'
    },
    {
      name: 'Reducción de Poscarga (IC Aguda)',
      doseStart: 0.3, doseMin: 0.1, doseMax: 5.0, doseUnit: 'µg/kg/min',
      pearl: 'Potente reductor de poscarga en IC con PA elevada. Combinar con inotrópico si el GC es muy bajo. Usar con precaución en IAM: puede causar "robo coronario" (vasodilatación de vasos sanos que desviía flujo del área isquémica).',
      alert: null
    }
  ]
},

{
  id: 'nitroglicerina',
  name: 'Nitroglicerina',
  category: 'Vasodilatadores',
  weightBased: false,
  defaultAmount: 50, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/min',
  amountUnits: ['mg'],
  doseUnits: ['µg/min', 'µg/hr'],
  indications: [
    {
      name: 'Angina Inestable / IAM',
      doseStart: 10, doseMin: 5, doseMax: 100, doseUnit: 'µg/min',
      pearl: 'Vasodilatador venoso predominante a dosis bajas (reduce precarga), arterial coronario a dosis moderadas. Contraindicado en hipotensión, infarto de VD y si el paciente tomó inhibidores de PDE5 (sildenafilo, tadalafilo) en las últimas 24-48h.',
      alert: null
    },
    {
      name: 'Edema Agudo de Pulmón (EAP) Hipertensivo',
      doseStart: 20, doseMin: 10, doseMax: 400, doseUnit: 'µg/min',
      pearl: 'En EAP hipertensivo la nitroglicerina en dosis altas (hasta 400 µg/min en algunos protocolos agresivos) reduce rápidamente la precarga y la PA. Monitorizar PA cada 5 min. La tolerancia a nitratos se desarrolla en 12-24h de infusión continua.',
      alert: null
    },
    {
      name: 'Control TA Perioperatorio',
      doseStart: 10, doseMin: 5, doseMax: 100, doseUnit: 'µg/min',
      pearl: 'Útil en cirugía cardíaca para prevenir espasmo de injertos arteriales. Menor riesgo de toxicidad que el nitroprusiato para control perioperatorio de la PA. Preferir en isquemia miocárdica activa por su efecto vasodilatador coronario directo.',
      alert: null
    }
  ]
},

// === MIXTOS ===
{
  id: 'epinefrina',
  name: 'Epinefrina (Adrenalina)',
  category: 'Mixtos',
  weightBased: true,
  defaultAmount: 4, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg', 'µg'],
  doseUnits: ['µg/kg/min', 'µg/min'],
  indications: [
    {
      name: 'Shock Anafiláctico (infusión)',
      doseStart: 0.1, doseMin: 0.05, doseMax: 1.0, doseUnit: 'µg/kg/min',
      pearl: 'La epinefrina IM (0.5 mg en muslo) es el PRIMER tratamiento en anafilaxia. La infusión continua se reserva para casos refractarios o recurrentes tras los bolos IM. Nunca demorar la IM esperando acceso venoso.',
      alert: null
    },
    {
      name: 'Shock Cardiogénico Refractario',
      doseStart: 0.05, doseMin: 0.01, doseMax: 0.5, doseUnit: 'µg/kg/min',
      pearl: 'Combina efecto inotrópico β1, cronotrópico y vasoconstrictor α. Reservar para shock cardiogénico refractario a dobutamina + norepinefrina. Aumenta el consumo de O₂ miocárdico — usar la menor dosis eficaz. Alta arritmo-genecidad.',
      alert: null
    },
    {
      name: 'Bradicardia Refractaria (puente)',
      doseStart: 2, doseMin: 2, doseMax: 10, doseUnit: 'µg/min',
      pearl: 'AHA 2025 expresa la infusión de epinefrina para bradicardia con pulso en µg/min. Si persiste el compromiso tras atropina, considera la infusión y/o estimulación transcutánea mientras se evalúa la necesidad de estimulación transvenosa.',
      alert: null
    }
  ]
},

{
  id: 'isoprenalina',
  name: 'Isoprenalina (Isoproterenol)',
  category: 'Mixtos',
  weightBased: true,
  defaultAmount: 1, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/min',
  amountUnits: ['mg', 'µg'],
  doseUnits: ['µg/min', 'µg/kg/min'],
  indications: [
    {
      name: 'Bradicardia Refractaria / Bloqueo AV',
      doseStart: 2.0, doseMin: 0.5, doseMax: 10.0, doseUnit: 'µg/min',
      pearl: 'Agonista β puro — aumenta FC y contractilidad sin vasoconstricción. Ideal en bloqueo AV completo como puente a marcapasos: aumenta la frecuencia de escape y la conducción por el nodo AV. Contraindicado en cardiopatía isquémica activa (taquicardia + vasodilatación = robo coronario).',
      alert: null
    },
    {
      name: 'Torsades de Pointes recurrente (QT largo adquirido)',
      doseStart: 2.0, doseMin: 1.0, doseMax: 8.0, doseUnit: 'µg/min',
      pearl: 'En la torsades recurrente por QT largo adquirido, ESC 2022 contempla aumentar la frecuencia con isoprenalina o estimulación cuando persiste pese a corregir los factores desencadenantes y administrar magnesio. El QT largo congénito requiere una estrategia diferente.',
      alert: null
    }
  ]
}

];
