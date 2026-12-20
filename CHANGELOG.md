# 📋 Changelog - CliniCalc

Todos los cambios notables del proyecto están documentados aquí.

---

## [2.0.4] - 2026-12-20

- Vasoactivos IV conserva la coma y el punto decimales, rechaza entradas ambiguas y comprueba el peso en kg o lb.
- La tasa se muestra tras cotejar la concentración final con la etiqueta o la bomba y confirmar los datos. Cualquier edición invalida el resultado.
- Se incorporan fuentes por indicación y avisos específicos de las presentaciones consultadas. La validación clínica independiente y el cotejo con los protocolos y las bombas locales siguen pendientes.

## [2.0.3] - 2026-12-10

- Inicio permite añadir o quitar una calculadora desde su ficha.
- TFG incorpora validación de entradas, unidades y categorías KDIGO.
- Glasgow describe la exploración de cada componente, registra los componentes no evaluables y contextualiza las recomendaciones de vía aérea.
- Vasoactivos IV revisa las conversiones, las unidades y la validación de dosis y preparación.
- La guía de antibioterapia empírica revisa 88 entidades y 194 escenarios, con referencias y pautas de dosis cuando corresponde. La validación clínica independiente y el cotejo con protocolos locales siguen pendientes.
- La actualización de la web instalada prepara los recursos locales para el uso sin conexión antes de activar la nueva versión.

## [1.0.0-final] - 2025-01-31

### ✨ Implementación Completa

**15/15 Calculadoras Médicas Funcionales:**

#### 🔬 Renal
- ✅ GFR (4 fórmulas: CKD-EPI 2021/2009, Cockroft-Gault, MDRD)
- ✅ Clearance de Creatinina 24h

#### ⚗️ Electrolitos
- ✅ Anion Gap con corrección por albúmina
- ✅ Calcio Corregido (fórmula de Payne)
- ✅ Sodio Corregido (Katz + Hillier)

#### 📏 Antropometría
- ✅ IMC (clasificación OMS completa)
- ✅ BSA (Mosteller + DuBois)
- ✅ Osmolaridad sérica + Gap osmolar

#### ❤️ Cardiología
- ✅ CHADS₂-VASc (estratificación de riesgo de ACV)
- ✅ HAS-BLED (riesgo de sangrado)

#### 🏥 Hepatología
- ✅ Child-Pugh (clasificación A/B/C)
- ✅ MELD + MELD-Na (prioridad trasplante)

#### 🦠 Infecciones
- ✅ CURB-65 (severidad neumonía)
- ✅ qSOFA (screening sepsis Sepsis-3)

#### 🩺 Otros
- ✅ Wells Score TEP (probabilidad TEP)

### 🎨 Características de Diseño
- ✅ Modo oscuro premium (predeterminado)
- ✅ Animaciones CSS3 suaves
- ✅ Responsive design mobile-first
- ✅ Logo médico personalizado integrado
- ✅ Paleta de colores profesional (navy + mint)

### 📱 Funcionalidad
- ✅ PWA instalable (100% offline)
- ✅ LocalStorage persistente
- ✅ Service Worker para modo offline
- ✅ Sistema de favoritos ⭐
- ✅ Pantalla principal personalizable (1-10 calc)
- ✅ Historial últimos 20 cálculos
- ✅ Búsqueda inteligente
- ✅ 4 tabs de navegación

### 🔄 Conversión de Unidades
- ✅ Creatinina: mg/dL ↔ µmol/L
- ✅ Peso: kg ↔ lb
- ✅ Altura: cm, m, in, ft
- ✅ Glucosa: mg/dL ↔ mmol/L
- ✅ BUN: mg/dL ↔ mmol/L
- ✅ Calcio: mg/dL ↔ mmol/L
- ✅ Albúmina: g/dL ↔ g/L
- ✅ Bilirrubina: mg/dL ↔ µmol/L

### 📊 Interpretaciones Clínicas
- ✅ GFR: KDIGO G1-G5 con descripción detallada
- ✅ IMC: OMS (bajo peso, normal, sobrepeso, obesidad I/II/III)
- ✅ Anion Gap: Normal, elevado con causas
- ✅ CHADS₂-VASc: Bajo/Moderado/Alto riesgo
- ✅ HAS-BLED: Bajo/Moderado/Alto riesgo
- ✅ Child-Pugh: Clase A/B/C con mortalidad
- ✅ CURB-65: Mortalidad 0.7%-57%
- ✅ qSOFA: Screening sepsis
- ✅ Wells TEP: Baja/Intermedia/Alta probabilidad
- ✅ MELD: Mortalidad a 3 meses

### 🏗️ Arquitectura
- ✅ 7 archivos JavaScript modulares
- ✅ 2 archivos CSS
- ✅ Vanilla JavaScript (sin frameworks)
- ✅ ~12,000 líneas de código
- ✅ Service Worker robusto
- ✅ Manifest PWA completo

### 📝 Documentación
- ✅ README.md completo (guía de uso, instalación, features)
- ✅ CHANGELOG.md (este archivo)
- ✅ Comentarios inline en código
- ✅ Ejemplos de uso

---

## [0.1.0] - 2025-01-30

### 🎯 Versión Inicial
- ✅ Estructura HTML completa
- ✅ Sistema de diseño CSS
- ✅ Navegación entre tabs
- ✅ Primera calculadora (GFR)
- ✅ Sistema de conversión de unidades
- ✅ LocalStorage básico
- ✅ PWA manifest

---

## Próximas Versiones

### [1.1.0] - Planificado
- 🔮 Export/Import de datos
- 🔮 Compartir resultados por WhatsApp/Email
- 🔮 Modo claro completo
- 🔮 Más idiomas (inglés, portugués)

### [1.2.0] - Futuro
- 🔮 Más calculadoras (Glasgow, Apache II, SOFA)
- 🔮 Gráficos de tendencias
- 🔮 Sincronización en la nube (opcional)
- 🔮 Modo de práctica/entrenamiento

---

## Formato del Changelog

Este archivo sigue el formato de [Keep a Changelog](https://keepachangelog.com/es/1.0.0/),
y este proyecto adhiere a [Versionado Semántico](https://semver.org/lang/es/).

**Tipos de cambios:**
- ✨ `Added` - Nueva funcionalidad
- 🔄 `Changed` - Cambios en funcionalidad existente
- 🐛 `Fixed` - Corrección de bugs
- 🗑️ `Removed` - Funcionalidad eliminada
- ⚠️ `Deprecated` - Funcionalidad obsoleta
- 🔒 `Security` - Vulnerabilidades corregidas

---

**CliniCalc v1.0.0-final** - Enero 2025  
*Sistema completo de calculadoras médicas profesionales*
