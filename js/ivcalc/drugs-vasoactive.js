// ============================================
// CLINICALC IV CALCULATOR — FÁRMACOS VASOACTIVOS
// Vasopresores, Inotrópicos, Vasodilatadores, Mixtos (12)
// ============================================

// Fuentes para infusión continua en adultos. La ficha corresponde a la presentación indicada.
const IV_SOURCES = {
  ssc: { title: 'SSC 2026 · Shock séptico en adultos', url: 'https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026' },
  levophedft: { title: 'LEVOPHED · Base y extravasación · 06/2023', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2c7dd2b0-cc10-4db6-bf56-6eb154ebeb10' },
  vas: { title: 'VASOSTRICT · Secciones 2.1 y 2.2 · 02/2023', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b1147beb-743e-4c62-8927-91192447f8b8' },
  phft: { title: 'Fenilefrina HCl 80 µg/mL · Sección 2.2 · 06/2025', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=71b8fb8a-e13a-246f-f7b4-aa912b9ccd54' },
  ph82: { title: 'Fenilefrina HCl 10 mg/mL · Sección 2.2 · 07/2025', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b54a0c59-e5e4-4fd7-ba91-c991ce87b148' },
  meta: { title: 'Metaraminol 10 mg/mL · Sección 4.2 · eMC 2023', url: 'https://www.medicines.org.uk/emc/product/14609/smpc' },
  hf: { title: 'AHA/ACC/HFSA 2022 · IC, tabla 20', url: 'https://professional.heart.org/-/media/832EA0F4E73948848612F228F7FA2D35.pdf' },
  aha: { title: 'AHA 2025 · Bradicardia con pulso en adultos', url: 'https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-Bradycardia-250514.pdf' },
  dopamineft: { title: 'Dopamina HCl · Sección 2.2 · 09/2023', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1f306ad2-3606-4525-5a8a-ce78f426c1a2' },
  mil: { title: 'Milrinona · Mantenimiento y ajuste renal · 06/2026', url: 'https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=0fdaee3c-2144-4ca7-9868-54d251f468c0&type=display' },
  sim: { title: 'AEMPS · Simdax, secciones 4.2, 4.3 y 6.6 · 09/2025', url: 'https://cima.aemps.es/cima/dochtml/ft/64154/FT_64154.html' },
  nitro: { title: 'Nitroprusiato concentrado · Posología, tabla 2 · 05/2025', url: 'https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2122b9c1-0af4-493b-82cc-63eee02f987f' },
  nitroglycerinft: { title: 'Nitroglicerina en dextrosa al 5 % · Baxter · 2016', url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=457a026c-ebce-4701-9deb-2d7652759a99' },
  rc2: { title: 'RCUK 2021 · Anafilaxia refractaria', url: 'https://www.resus.org.uk/sites/default/files/2021-04/Refractory%20anaphylaxis%20algorithm%202021.pdf' },
  iso: { title: 'Isoprenalina Macure · Secciones 4.1–4.3 · 2021', url: 'https://www.medicines.org.uk/emc/product/12511/smpc' },
  res: { title: 'RCUK 2025 · Bradicardia en adultos', url: 'https://www.resus.org.uk/library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines' },
  tdp: { title: 'RCUK 2025 · Taquiarritmias en adultos', url: 'https://www.resus.org.uk/sites/default/files/2025-10/Adult%20tachyarrhythmia%20algorithm%202025.pdf' },
  ashp: { title: 'ASHP · Concentraciones para adultos · 12/2026', url: 'https://www.ashp.org/-/media/assets/pharmacy-practice/s4s/docs/Adult-Infusion-Standards.pdf?rev=94dc323c51e34588add5d1b2aa77cb36' },
};

const DRUGS_VASOACTIVE = [

// === VASOPRESORES ===
{
  id: 'norepinefrina',
  name: 'Norepinefrina',
  category: 'Vasopresores',
  warning: 'Verifica norepinefrina base frente a sal en la etiqueta. Vigila el acceso por riesgo de extravasación y necrosis. LEVOPHED expresa la dosis en µg/min y no establece un intervalo por kg para cada contexto.',
  weightBased: true,
  defaultAmount: 4, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg', 'µg'],
  doseUnits: ['µg/kg/min', 'µg/kg/hr', 'µg/min'],
  indications: [
    {
      name: 'Shock Séptico',
      sources: ['ssc', 'levophedft'], rangeDocumented: false,
      doseStart: 0.1, doseMin: 0.01, doseMax: 3.0, doseUnit: 'µg/kg/min',
      pearl: 'Surviving Sepsis Campaign 2026 recomienda norepinefrina como primera línea habitual en shock séptico. Si se requieren dosis crecientes, sugiere añadir vasopresina. Si la PAM sigue inadecuada con ambas, sugiere añadir epinefrina.',
      alert: null
    },
    {
      name: 'Shock Distributivo / Vasodilatador',
      sources: ['levophedft', 'rc2'], rangeDocumented: false,
      doseStart: 0.05, doseMin: 0.01, doseMax: 2.0, doseUnit: 'µg/kg/min',
      pearl: 'Verifica la volemia y el protocolo de la causa específica. Si hay anafilaxia, sigue su protocolo de emergencia. No retrases la epinefrina IM.',
      alert: null
    },
    {
      name: 'Hipotensión Perioperatoria',
      sources: ['levophedft'], rangeDocumented: false,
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
  warning: 'Confirma UI/min frente a UI/h y vigila la isquemia. La ficha de VASOSTRICT se refiere a hipotensión persistente pese a líquidos y catecolaminas. Distingue la premezcla lista para usar del vial que requiere dilución.',
  weightBased: false,
  defaultAmount: 20, defaultAmountUnit: 'UI', defaultVolume: 100,
  defaultDoseUnit: 'UI/min',
  amountUnits: ['UI'],
  doseUnits: ['UI/min', 'UI/hr'],
  indications: [
    {
      name: 'Shock Séptico Refractario (coadyuvante)',
      sources: ['vas', 'ssc'], rangeDocumented: true,
      doseStart: 0.01, doseMin: 0.01, doseMax: 0.07, doseUnit: 'UI/min',
      pearl: 'La SSC 2026 sugiere añadir vasopresina si aumentan las necesidades de norepinefrina. La referencia de VASOSTRICT describe titulación y no sustituye una pauta fija institucional. No aumentes una dosis fija guiándote por el extremo superior.',
      alert: null
    },
    {
      name: 'Vasodilatación Refractaria Postcirugía Cardíaca',
      sources: ['vas'], rangeDocumented: true,
      doseStart: 0.03, doseMin: 0.03, doseMax: 0.1, doseUnit: 'UI/min',
      pearl: 'Referencia específica de VASOSTRICT en shock vasodilatador poscardiotomía. No extrapolar el intervalo de sepsis.',
      alert: null
    }
  ]
},

{
  id: 'fenilefrina',
  name: 'Fenilefrina',
  warning: 'Usa la cantidad de clorhidrato de fenilefrina de la etiqueta. Verifica el peso incluso si la orden es absoluta. La referencia es perioperatoria en adultos. No usar el intervalo de shock vasodilatador.',
  category: 'Vasopresores',
  weightBased: true,
  defaultAmount: 20, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg', 'µg'],
  doseUnits: ['µg/kg/min', 'µg/min'],
  indications: [
    {
      name: 'Hipotensión perioperatoria',
      sources: ['phft', 'ph82'], rangeDocumented: true,
      doseStart: 1.0, doseMin: 0.5, doseMax: 1.4, doseUnit: 'µg/kg/min',
      pearl: 'Puede causar bradicardia refleja. Verifica la frecuencia cardíaca, el contexto anestésico y el intervalo de infusión específico de la presentación. No extrapoles pautas de shock a anestesia.',
      alert: null
    },
    {
      name: 'Hipotensión por Anestesia Espinal',
      sources: ['phft', 'ph82'], rangeDocumented: true,
      doseStart: 1, doseMin: 0.5, doseMax: 1.4, doseUnit: 'µg/kg/min',
      pearl: 'Referencia para tratar hipotensión durante anestesia neuroaxial. No es una pauta de profilaxis obstétrica. Vigila la presión arterial y la frecuencia cardíaca.',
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
      sources: ['meta'], rangeDocumented: false,
      doseStart: 1.0, doseMin: 0.5, doseMax: 5.0, doseUnit: 'mg/hr',
      pearl: 'La ficha de 10 mg/mL exige dilución para perfusión y ajuste según la presión arterial. No conviertas una orden de bolo.',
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
      sources: ['hf'], rangeDocumented: true,
      doseStart: 5.0, doseMin: 2.5, doseMax: 20.0, doseUnit: 'µg/kg/min',
      pearl: 'Inotrópico para pacientes seleccionados con bajo gasto e hipoperfusión. La presión arterial puede subir o bajar y existe riesgo de taquiarritmias. Referencia de dosis: AHA/ACC/HFSA 2022, tabla 20.',
      alert: null
    },
    {
      name: 'IC Aguda Descompensada',
      sources: ['hf'], rangeDocumented: true,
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
      sources: ['aha'], rangeDocumented: true,
      doseStart: 5.0, doseMin: 5.0, doseMax: 20.0, doseUnit: 'µg/kg/min',
      pearl: 'AHA 2025: si la bradicardia con compromiso hemodinámico no responde a atropina, considerar marcapasos transcutáneo y/o infusión de dopamina o epinefrina según el contexto.',
      alert: null
    },
    {
      name: 'Soporte vasopresor',
      sources: ['dopamineft', 'ssc'], rangeDocumented: false,
      doseStart: 10.0, doseMin: 10.0, doseMax: 20.0, doseUnit: 'µg/kg/min',
      pearl: 'El efecto alfa por encima de 10 µg/kg/min es una descripción farmacodinámica, no un intervalo terapéutico. Vigila las arritmias. En shock séptico, SSC 2026 recomienda norepinefrina antes que dopamina.',
      alert: 'No usar dopamina a dosis bajas para prevenir ni tratar la lesión renal aguda.'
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
      sources: ['mil', 'hf'], rangeDocumented: true,
      doseStart: 0.375, doseMin: 0.375, doseMax: 0.75, doseUnit: 'µg/kg/min',
      pearl: 'Referencia de mantenimiento del etiquetado. La insuficiencia renal prolonga la eliminación y puede requerir una tasa de mantenimiento inferior a la referencia.',
      alert: 'Esta calculadora hace la conversión de una orden. Verifica el ajuste renal y el monitorizado de presión y ritmo.'
    },
    {
      name: 'Puente a Trasplante / DAVI',
      sources: ['hf', 'mil'], rangeDocumented: false,
      doseStart: 0.5, doseMin: 0.375, doseMax: 0.75, doseUnit: 'µg/kg/min',
      pearl: 'El puente al trasplante o a asistencia mecánica requiere evaluación especializada. La ficha de milrinona citada es para tratamiento corto de IC aguda descompensada. La tabla 20 de AHA/ACC/HFSA contempla otras tasas de mantenimiento.',
      alert: 'La insuficiencia renal puede requerir una tasa de mantenimiento inferior a la referencia.'
    }
  ]
},

{
  id: 'levosimendan',
  name: 'Levosimendán',
  warning: 'Simdax está contraindicado en insuficiencia renal grave (aclaramiento de creatinina <30 mL/min), insuficiencia hepática grave, hipotensión grave y taquicardia, obstrucción mecánica significativa del llenado o vaciado ventricular y antecedentes de torsades de pointes. Comprueba la ficha completa.',
  category: 'Inotrópicos',
  weightBased: true,
  defaultAmount: 12.5, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg'],
  doseUnits: ['µg/kg/min'],
  indications: [
    {
      name: 'IC Aguda Descompensada',
      sources: ['sim'], rangeDocumented: true,
      doseStart: 0.1, doseMin: 0.05, doseMax: 0.2, doseUnit: 'µg/kg/min',
      pearl: 'Simdax se emplea a corto plazo en descompensación aguda grave de IC crónica con indicación de soporte inotrópico. Solo mantenimiento, no carga. Monitoriza ECG, presión, frecuencia y diuresis. El efecto puede persistir días.',
      alert: null
    }
  ]
},

// === VASODILATADORES ===
{
  id: 'nitroprusiato',
  name: 'Nitroprusiato de Sodio',
  category: 'Vasodilatadores',
  warning: 'Monitorización continua de presión arterial. Riesgo de toxicidad por cianuro, especialmente por encima de 2 µg/kg/min. Protege la solución de la luz. Verifica función renal y exposición acumulada. En el concentrado citado, 10 µg/kg/min es el máximo durante un máximo de 10 minutos, nunca mantenimiento.',
  weightBased: true,
  defaultAmount: 50, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/kg/min',
  amountUnits: ['mg'],
  doseUnits: ['µg/kg/min'],
  indications: [
    {
      name: 'Crisis Hipertensiva Severa',
      sources: ['nitro'], rangeDocumented: true,
      doseStart: 0.5, doseMin: 0.3, doseMax: 10.0, doseUnit: 'µg/kg/min',
      pearl: 'Confirma el límite de tiempo de la presentación antes de iniciar la infusión.',
      alert: 'Si al cabo de 10 minutos a la tasa máxima no hay control adecuado, la ficha exige suspender la perfusión inmediatamente.'
    },
    {
      name: 'Reducción de Poscarga (IC Aguda)',
      sources: ['nitro'], rangeDocumented: false,
      doseStart: 0.3, doseMin: 0.3, doseMax: 5.0, doseUnit: 'µg/kg/min',
      pearl: 'En IC aguda, la ficha del concentrado requiere monitorización hemodinámica invasiva y control simultáneo de diuresis. El límite de la ficha no sustituye límites más bajos del protocolo de IC.',
      alert: null
    }
  ]
},

{
  id: 'nitroglicerina',
  name: 'Nitroglicerina',
  category: 'Vasodilatadores',
  warning: 'Contraindicada con inhibidores de PDE5 o riociguat. Comprueba el intervalo de exclusión del medicamento, presión arterial, posible infarto de ventrículo derecho y contraindicaciones de la ficha. La adsorción al PVC reduce la dosis administrada. Verifica el equipo de perfusión.',
  weightBased: false,
  defaultAmount: 50, defaultAmountUnit: 'mg', defaultVolume: 250,
  defaultDoseUnit: 'µg/min',
  amountUnits: ['mg'],
  doseUnits: ['µg/min', 'µg/hr'],
  indications: [
    {
      name: 'Angina Inestable / IAM',
      sources: ['nitroglycerinft'], rangeDocumented: false,
      doseStart: 10, doseMin: 5, doseMax: 100, doseUnit: 'µg/min',
      pearl: 'Verifica la indicación y la tolerancia hemodinámica en el síndrome coronario agudo.',
      alert: null
    },
    {
      name: 'Edema Agudo de Pulmón (EAP) Hipertensivo',
      sources: ['nitroglycerinft'], rangeDocumented: false,
      doseStart: 20, doseMin: 10, doseMax: 400, doseUnit: 'µg/min',
      pearl: 'Las pautas de dosis altas corresponden a protocolos específicos. Confirma el contexto hipertensivo, la monitorización y los límites locales antes de emplearlas.',
      alert: null
    },
    {
      name: 'Control TA Perioperatorio',
      sources: ['nitroglycerinft'], rangeDocumented: false,
      doseStart: 10, doseMin: 5, doseMax: 100, doseUnit: 'µg/min',
      pearl: 'Comprueba el objetivo de presión, la monitorización y la pauta del equipo de anestesia.',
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
      sources: ['rc2'], rangeDocumented: false,
      doseStart: 0.1, doseMin: 0.05, doseMax: 1.0, doseUnit: 'µg/kg/min',
      pearl: 'La epinefrina IM es el tratamiento inicial, sin esperar al acceso venoso. El algoritmo RCUK reserva la infusión para síntomas respiratorios o circulatorios persistentes tras dos dosis IM adecuadas. Requiere ayuda experta, línea exclusiva, bomba y monitorización continua. No introduzcas una dosis IM ni un bolo.',
      alert: null
    },
    {
      name: 'Shock Cardiogénico Refractario',
      sources: ['hf'], rangeDocumented: false,
      doseStart: 0.05, doseMin: 0.01, doseMax: 0.5, doseUnit: 'µg/kg/min',
      pearl: 'Verifica con el equipo de shock la indicación y los objetivos hemodinámicos. Vigila el ritmo y el riesgo de isquemia.',
      alert: null
    },
    {
      name: 'Bradicardia Refractaria (puente)',
      sources: ['aha'], rangeDocumented: true,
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
      sources: ['res', 'iso'], rangeDocumented: false,
      doseStart: 2.0, doseMin: 0.5, doseMax: 10.0, doseUnit: 'µg/min',
      pearl: 'Comprueba la indicación para estimulación y la monitorización ECG. RCUK expresa el inicio en µg/min. La ficha de Macure usa µg/kg/min para bloqueo AV y contraindica la administración simultánea de adrenalina, entre otras restricciones.',
      alert: null
    },
    {
      name: 'Torsades de Pointes recurrente (QT largo adquirido)',
      sources: ['tdp', 'iso'], rangeDocumented: false,
      doseStart: 2.0, doseMin: 1.0, doseMax: 8.0, doseUnit: 'µg/min',
      pearl: 'El algoritmo RCUK contempla isoprenalina o estimulación para elevar la frecuencia en TV polimórfica con QT prolongado. No extrapolar al QT largo congénito. La ficha de Macure contraindica arritmias ventriculares preexistentes. Requiere valoración especializada y protocolo específico.',
      alert: null
    }
  ]
}

];
