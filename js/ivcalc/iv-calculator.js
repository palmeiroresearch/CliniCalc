// ============================================
// CLINICALC IV CALCULATOR — MOTOR + FORMULARIO
// ID 29 | Categoría: critico
// ============================================

// === ESTADO GLOBAL ===
let _ivSelectedDrug = null;
let _ivSelectedIndicationIdx = 0;
// Adultos. La fórmula convierte una orden existente usando la concentración final.
const IV_DOSE_UNITS = {
    'µg/kg/min': { factor: 0.001, perKg: true, base: 'mg' },
    'µg/kg/hr': { factor: 0.001 / 60, perKg: true, base: 'mg' },
    'µg/min': { factor: 0.001, base: 'mg' },
    'µg/hr': { factor: 0.001 / 60, base: 'mg' },
    'mg/hr': { factor: 1 / 60, base: 'mg' },
    'UI/min': { factor: 1, base: 'UI' },
    'UI/hr': { factor: 1 / 60, base: 'UI' }
};

// Conservar lo que se teclea o pega. Los controles number pueden descartar
// una coma antes del evento input, incluso en una página en español.
function parseIVDecimal(text) {
    if (typeof text !== 'string' || !/^(?:0|[1-9][0-9]*)(?:[.,][0-9]+)?$/.test(text)) return NaN;
    const value = Number(text.replace(',', '.'));
    // No aceptar cifras que se pierdan al pasar al formato numérico de JS.
    const digits = text.replace(/[.,]/, '');
    return digits.length <= 15 && value > 0 && Number.isFinite(value) ? value : NaN;
}

// Un input de una sola línea puede concatenar filas pegadas ("1\n2" → "12").
function handleIVPaste(event) {
    if (!event.target.matches('input')) return;
    const text = event.clipboardData?.getData('text/plain');
    if (text && !/[\r\n]/.test(text)) return;
    event.preventDefault();
    event.target.value = '';
    updateIVCalc();
    const error = document.createElement('p');
    error.setAttribute('role', 'alert');
    error.textContent = 'Pega una sola cifra, sin saltos de línea.';
    document.getElementById('ivResult').prepend(error);
}

function calculateIVInfusion({ drug, indication, amount, amountUnit, volume, dose, doseUnit, weight, weightUnit }) {
    const positive = value => Number.isFinite(value) && value > 0;
    const unit = Object.hasOwn(IV_DOSE_UNITS, doseUnit) ? IV_DOSE_UNITS[doseUnit] : null;
    if (!drug?.indications?.includes(indication)) {
        return { error: 'Selecciona una indicación del fármaco.' };
    }
    const reference = IV_DOSE_UNITS[indication.doseUnit];
    if (!unit || !reference || !drug.amountUnits.includes(amountUnit) || !drug.doseUnits.includes(doseUnit)) {
        return { error: 'Revisa las unidades del fármaco, la preparación y la orden.' };
    }
    const base = amountUnit === 'UI' ? 'UI' : 'mg';
    if (base !== unit.base || base !== reference.base) {
        return { error: 'Las unidades de la preparación y la orden son incompatibles.' };
    }
    if (![amount, volume, dose].every(positive) || volume < 1 || volume > 2000) {
        return { error: 'Introduce valores positivos y verifica el volumen final de la preparación (1–2000 mL).' };
    }

    const weightKg = weightUnit === 'lb' ? weight * 0.45359237 : weight;
    if ((unit.perKg || reference.perKg) && (!['kg', 'lb'].includes(weightUnit) || !positive(weight) || weightKg < 1 || weightKg > 300)) {
        return { error: 'Comprueba el peso y su unidad. El formulario admite de 1 a 300 kg o su equivalente en lb.' };
    }

    const concentration = (amountUnit === 'µg' ? amount / 1000 : amount) / volume;
    const dosePerMin = dose * unit.factor * (unit.perKg ? weightKg : 1);
    const rate = dosePerMin / concentration * 60;
    if (![concentration, dosePerMin, rate].every(positive)) {
        return { error: 'El cálculo no produjo una tasa válida. Revisa los datos y las unidades.' };
    }

    const equivalent = dosePerMin / (reference.factor * (reference.perKg ? weightKg : 1));
    if (!positive(equivalent)) return { error: 'Revisa la dosis y el peso.' };
    const tolerance = Math.abs(equivalent) * Number.EPSILON * 8;
    const outsideRange = equivalent < indication.doseMin - tolerance || equivalent > indication.doseMax + tolerance;
    // La conversión aritmética se conserva para comprobarla en pruebas.
    // La vista no debe ofrecer una tasa cuando se rebasa un límite de la ficha citada.
    let stopReason = null;
    if (drug.id === 'fenilefrina' && (equivalent > indication.doseMax + tolerance || dosePerMin > 0.2 + Number.EPSILON)) {
        stopReason = 'Dosis fuera de los límites perioperatorios de referencia. La ficha de 80 µg/mL también limita el total a 200 µg/min. Verifica la presentación y la orden.';
    } else if (drug.id === 'levosimendan' && concentration > 0.05 + Number.EPSILON) {
        stopReason = 'Concentración fuera del límite de Simdax (0,05 mg/mL). Riesgo de precipitación. Verifica la dilución.';
    } else if (drug.id === 'nitroprusiato' && equivalent > 10 + tolerance) {
        stopReason = 'Dosis fuera del máximo de 10 µg/kg/min del concentrado citado. Verifica la orden.';
    }
    return { rate, concentration, concentrationUnit: base + '/mL', equivalent, outsideRange, stopReason };
}

const ivNumber = new Intl.NumberFormat('es', { maximumSignificantDigits: 6, useGrouping: false });
const ivFormat = value => ivNumber.format(value);
const ivInputFormat = new Intl.NumberFormat('es', { maximumSignificantDigits: 15, useGrouping: false });

// La concentración se transcribe de forma independiente. Comparamos con
// seis cifras significativas, sin redondear los valores usados en la tasa.
function matchesIVConcentration(result, label, labelUnit) {
    if (!Number.isFinite(label) || label <= 0) return false;
    const micrograms = result.concentrationUnit === 'mg/mL' && labelUnit === 'µg/mL';
    if (!micrograms && labelUnit !== result.concentrationUnit) return false;
    const expected = result.concentration * (micrograms ? 1000 : 1);
    return expected.toPrecision(6) === label.toPrecision(6);
}

function updateIVCalc(confirmed = false) {
    const out = document.getElementById('ivResult');
    const drug = _ivSelectedDrug;
    if (!out || !drug) return;
    // Invalidar inmediatamente el resultado anterior ante cualquier edición.
    out.replaceChildren();
    const indication = drug.indications[_ivSelectedIndicationIdx];
    if (!indication) return;
    const read = id => document.getElementById(id).value;
    const number = id => parseIVDecimal(read(id));
    const order = {
        drug, indication,
        amount: number('ivAmount'), amountUnit: read('ivAmountUnit'),
        volume: number('ivVolume'), dose: number('ivDose'), doseUnit: read('ivDoseUnit'),
        weight: number('ivWeight'), weightUnit: read('ivWeightUnit')
    };
    const needsWeight = IV_DOSE_UNITS[order.doseUnit]?.perKg || IV_DOSE_UNITS[indication.doseUnit].perKg;
    document.getElementById('ivWeightRow').style.display = needsWeight ? 'flex' : 'none';
    if (!needsWeight) document.getElementById('ivWeight').value = '';
    const result = calculateIVInfusion(order);
    const label = number('ivLabel');
    const labelUnit = read('ivLabelUnit');
    const append = (message, role) => {
        const p = document.createElement('p');
        p.style.margin = '8px 0';
        if (role) p.setAttribute('role', role);
        if (role === 'alert') p.style.cssText += 'color:var(--danger);font-weight:700;';
        p.textContent = message;
        out.appendChild(p);
    };
    for (const warning of [drug.warning, indication.alert]) {
        if (warning) append(warning, 'note');
    }
    if (indication.pearl) append(indication.pearl);
    if (result.error) {
        const fields = ['ivAmount', 'ivVolume', 'ivDose'];
        if (needsWeight) fields.push('ivWeight');
        const invalid = fields.find(id => read(id) && !Number.isFinite(number(id)));
        if (invalid) {
            const name = document.querySelector(`label[for="${invalid}"]`).textContent;
            append(`${name}: usa una cifra positiva con un solo separador decimal, sin espacios ni separadores de miles.`, 'alert');
            return;
        }
        append(result.error, 'status');
        return;
    }
    if (result.stopReason) {
        append(result.stopReason, 'alert');
        return;
    }
    if (result.outsideRange) {
        // Los umbrales antiguos sin respaldo específico solo se conservan como aviso adicional.
        append(indication.rangeDocumented
            ? 'Dosis fuera de la referencia citada. Verifica la indicación, la orden y el protocolo.'
            : 'Dosis fuera de los umbrales internos previos, sin intervalo clínico verificado. Revisa la orden y las unidades con el protocolo local.', 'alert');
    }
    if (!matchesIVConcentration(result, label, labelUnit)) {
        if (!read('ivLabel')) {
            append('Introduce la concentración final de la etiqueta o de la biblioteca de la bomba.', 'status');
        } else {
            append('La concentración no coincide o el formato es incorrecto. Revisa mg frente a µg, cantidad total, volumen final y etiqueta.', 'alert');
        }
        return;
    }

    const { amount, amountUnit, volume, dose, doseUnit, weight, weightUnit } = order;
    const weightText = needsWeight ? ` · ${ivInputFormat.format(weight)} ${weightUnit}` : '';
    append(`${drug.name} · ${indication.name}`);
    append(`${ivInputFormat.format(amount)} ${amountUnit} en ${ivInputFormat.format(volume)} mL finales · ${ivInputFormat.format(label)} ${labelUnit}`);
    append(`Orden: ${ivInputFormat.format(dose)} ${doseUnit}${weightText}`);
    append(`Dosis equivalente: ${ivFormat(result.equivalent)} ${indication.doseUnit}`);
    if (confirmed !== true) {
        const button = document.createElement('button');
        button.type = 'button';
        button.id = 'ivConfirm';
        button.className = 'btn btn-primary';
        button.textContent = 'He cotejado la orden y la preparación. Mostrar tasa';
        button.onclick = () => updateIVCalc(true);
        out.appendChild(button);
        return;
    }
    const card = document.createElement('strong');
    card.className = 'result-card';
    card.setAttribute('role', 'status');
    card.style.cssText = 'display:block;font-size:24px;overflow-wrap:anywhere;';
    card.textContent = ivFormat(result.rate) + ' mL/h';
    out.appendChild(card);
    append('Conversión matemática. Verifica los límites y la precisión de la bomba con el protocolo local.');
}

// === SELECTOR DE FÁRMACO ===
function showIVDrugSelector() {
    const isDesktop = window.innerWidth > 640;
    const overlay = document.createElement('div');
    overlay.className = 'reorder-modal-overlay';
    overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,0.6);
        backdrop-filter:blur(4px);z-index:10000;display:flex;
        align-items:${isDesktop ? 'center' : 'flex-end'};justify-content:center;
        animation:fadeIn 0.2s ease;padding:${isDesktop ? '20px' : '0'};`;

    // Build flat drug list with sticky section headers
    let listHtml = '';
    for (const cat of IV_DRUG_CATEGORIES) {
        const drugs = getDrugsByCategory(cat.id);
        if (!drugs.length) continue;
        listHtml += `
            <div style="padding:8px 16px 6px;font-size:11px;font-weight:700;color:var(--text-tertiary);
                        text-transform:uppercase;letter-spacing:0.06em;background:var(--bg-secondary);
                        border-bottom:1px solid var(--border-color);position:sticky;top:0;z-index:1;">
                ${cat.icon}&nbsp; ${cat.label}
            </div>`;
        listHtml += drugs.map(d => `
            <div onclick="selectIVDrug('${d.id}');this.closest('.iv-drug-overlay').remove();"
                style="padding:13px 16px 13px 24px;cursor:pointer;border-bottom:1px solid var(--border-color);
                       font-size:14px;color:var(--text-primary);"
                onmouseover="this.style.background='var(--bg-secondary)'"
                onmouseout="this.style.background=''">
                ${d.name}
            </div>`).join('');
    }

    const borderRadius = isDesktop ? 'var(--radius-xl)' : 'var(--radius-xl) var(--radius-xl) 0 0';
    const animation    = isDesktop ? 'scaleIn 0.2s ease' : 'slideUp 0.3s cubic-bezier(0.34,1.56,0.64,1)';
    const maxHeight    = isDesktop ? '75vh' : '85vh';
    const width        = isDesktop ? '420px' : '100%';

    overlay.classList.add('iv-drug-overlay');
    overlay.innerHTML = `
        <div style="background:var(--bg-card);border-radius:${borderRadius};
                    width:${width};max-width:560px;max-height:${maxHeight};
                    display:flex;flex-direction:column;box-shadow:var(--shadow-xl);
                    animation:${animation};">
            <div style="padding:16px 20px;border-bottom:1px solid var(--border-color);
                        display:flex;justify-content:space-between;align-items:center;flex-shrink:0;">
                <h3 style="font-size:16px;font-weight:700;margin:0;">💊 Seleccionar Fármaco</h3>
                <button onclick="this.closest('.iv-drug-overlay').remove()"
                    style="background:var(--bg-secondary);border:none;width:32px;height:32px;
                           border-radius:8px;cursor:pointer;font-size:18px;display:flex;
                           align-items:center;justify-content:center;color:var(--text-secondary);">✕</button>
            </div>
            <div style="overflow-y:auto;flex:1;">${listHtml}</div>
        </div>`;
    overlay.onclick = e => { if (e.target === overlay) overlay.remove(); };
    document.body.appendChild(overlay);
}

function selectIVDrug(drugId) {
    const drug = getDrugById(drugId);
    if (!drug) return;
    _ivSelectedDrug = drug;
    _ivSelectedIndicationIdx = 0;

    // Update drug button
    const btn = document.getElementById('ivDrugBtn');
    if (btn) {
        btn.innerHTML = `<span style="font-size:13px;font-weight:700;color:var(--brand-accent);">${drug.name}</span>
            <span style="font-size:11px;color:var(--text-tertiary);">· ${drug.category} · toca para cambiar</span>`;
    }

    document.getElementById('ivFields').hidden = false;
    // Cada cambio de fármaco requiere transcribir de nuevo la preparación.
    const amountEl = document.getElementById('ivAmount');
    const volEl    = document.getElementById('ivVolume');
    const unitEl   = document.getElementById('ivAmountUnit');
    const doseUnitEl = document.getElementById('ivDoseUnit');
    const labelUnit = document.getElementById('ivLabelUnit');
    labelUnit.replaceChildren();
    const units = drug.defaultAmountUnit === 'UI' ? ['UI/mL'] : ['µg/mL', 'mg/mL'];
    for (const unit of units) labelUnit.add(new Option(unit, unit));
    document.getElementById('ivLabel').value = '';
    document.getElementById('ivWeightUnit').value = 'kg';

    if (amountEl)   amountEl.value = '';
    if (volEl)      volEl.value    = '';
    document.getElementById('ivWeight').value = '';

    if (unitEl) {
        unitEl.innerHTML = drug.amountUnits.map(u =>
            `<option value="${u}" ${u === drug.defaultAmountUnit ? 'selected' : ''}>${u}</option>`
        ).join('');
    }

    if (doseUnitEl) {
        doseUnitEl.innerHTML = drug.doseUnits.map(u =>
            `<option value="${u}" ${u === drug.defaultDoseUnit ? 'selected' : ''}>${u}</option>`
        ).join('');
    }

    // Build indication select
    const indicSelect = document.getElementById('ivIndication');
    if (indicSelect) {
        indicSelect.innerHTML = drug.indications.map((ind, i) =>
            `<option value="${i}">${ind.name}</option>`
        ).join('');
        indicSelect.style.display = 'block';
        document.getElementById('ivIndicationRow').style.display = 'flex';
    }

    selectIVIndication(0);
}

function selectIVIndication(idx) {
    if (!_ivSelectedDrug) return;
    _ivSelectedIndicationIdx = Number(idx);
    const indic = _ivSelectedDrug.indications[_ivSelectedIndicationIdx];
    if (!indic) {
        document.getElementById('ivResult').replaceChildren();
        return;
    }

    const doseEl     = document.getElementById('ivDose');
    const doseUnitEl = document.getElementById('ivDoseUnit');
    const rangeEl    = document.getElementById('ivDoseRange');

    if (doseEl)     doseEl.value = '';
    if (doseUnitEl) {
        doseUnitEl.value = indic.doseUnit;
    }
    if (rangeEl) {
        rangeEl.textContent = indic.rangeDocumented
            ? `Referencia para adultos: ${ivFormat(indic.doseMin)}–${ivFormat(indic.doseMax)} ${indic.doseUnit} · ${IV_SOURCES[indic.sources[0]].title}. Verifica el protocolo local.`
            : 'Sin intervalo verificado para esta indicación. La conversión no valida la dosis. Coteja la orden con el protocolo local.';
    }

    const list = document.getElementById('ivSources');
    list.replaceChildren();
    for (const key of [...indic.sources, 'ashp']) {
        const source = IV_SOURCES[key];
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = source.title;
        item.appendChild(link);
        list.appendChild(item);
    }
    document.getElementById('ivSourceDetails').hidden = false;
    updateIVCalc();
}

// === FORMULARIO ===
function createIVCalculatorForm() {
    _ivSelectedDrug = null;
    _ivSelectedIndicationIdx = 0;
    return `
<div style="padding:0;">
    <div style="background:#f59e0b11;border-left:4px solid #f59e0b;padding:14px 16px;
                border-radius:8px;margin-bottom:16px;">
        <p style="font-size:12px;color:var(--text-secondary);margin:0;line-height:1.6;">
            <strong>Infusión IV continua en adultos.</strong> Introduce la dosis prescrita, la cantidad total de fármaco y el volumen final de la etiqueta. Comprueba la concentración y las unidades con el protocolo local y la biblioteca de la bomba de infusión. <strong>Validación clínica pendiente.</strong> Escribe los decimales con coma o punto y un cero inicial si son menores que uno. No agrupes los miles.
        </p>
    </div>

    <!-- SELECTOR DE FÁRMACO -->
    <button type="button" id="ivDrugBtn" onclick="showIVDrugSelector()"
        style="width:100%;padding:16px;background:var(--bg-secondary);border:2px dashed var(--border-color);
               border-radius:var(--radius-lg);cursor:pointer;text-align:left;margin-bottom:16px;
               display:flex;flex-direction:column;gap:4px;transition:border-color var(--transition-fast);"
        onmouseover="this.style.borderColor='var(--brand-accent)'"
        onmouseout="this.style.borderColor='var(--border-color)'">
        <span style="font-size:13px;color:var(--text-tertiary);">🧪 Seleccionar fármaco →</span>
        <span style="font-size:11px;color:var(--text-tertiary);">12 fármacos disponibles</span>
    </button>

    <div id="ivFields" hidden onpaste="handleIVPaste(event)">
        <!-- INDICACIÓN -->
        <div id="ivIndicationRow" style="display:none;flex-direction:column;gap:4px;margin-bottom:14px;">
            <label for="ivIndication" style="font-size:12px;font-weight:600;color:var(--text-secondary);text-transform:uppercase;
                          letter-spacing:0.05em;">Indicación / Contexto clínico</label>
            <select id="ivIndication" class="form-input"
                    onchange="selectIVIndication(this.value)" style="display:none;"></select>
        </div>

        <div id="ivWeightRow" style="display:none;flex-direction:column;">
            <label for="ivWeight">Peso corporal</label>
            <div class="iv-pair">
                <input type="text" inputmode="decimal" autocomplete="off" id="ivWeight" class="form-input" oninput="updateIVCalc()">
                <select id="ivWeightUnit" class="form-input" aria-label="Unidad de peso" onchange="document.getElementById('ivWeight').value=''; updateIVCalc()">
                    <option value="kg">kg</option>
                    <option value="lb">lb</option>
                </select>
            </div>
        </div>
        <label for="ivAmount">Cantidad total de fármaco</label>
        <div class="iv-pair">
            <input type="text" inputmode="decimal" autocomplete="off" id="ivAmount" class="form-input" oninput="updateIVCalc()">
            <select id="ivAmountUnit" class="form-input" aria-label="Unidad de cantidad" onchange="document.getElementById('ivAmount').value=''; updateIVCalc()"></select>
        </div>
        <label for="ivVolume">Volumen final (mL)</label>
        <input type="text" inputmode="decimal" autocomplete="off" id="ivVolume" class="form-input" oninput="updateIVCalc()" style="margin:5px 0 14px;">
        <label for="ivLabel">Concentración final según etiqueta o bomba</label>
        <div class="iv-pair">
            <input type="text" inputmode="decimal" autocomplete="off" id="ivLabel" class="form-input" oninput="updateIVCalc()">
            <select id="ivLabelUnit" class="form-input" aria-label="Unidad de concentración" onchange="document.getElementById('ivLabel').value=''; updateIVCalc()"></select>
        </div>
        <label for="ivDose">Dosis prescrita</label>
        <div class="iv-pair">
            <input type="text" inputmode="decimal" autocomplete="off" id="ivDose" class="form-input" oninput="updateIVCalc()">
            <select id="ivDoseUnit" class="form-input" aria-label="Unidad de dosis" onchange="document.getElementById('ivDose').value=''; updateIVCalc()"></select>
        </div>
        <p id="ivDoseRange" style="font-size:13px;margin:8px 0;"></p>
    </div>
    <div id="ivResult" style="overflow-wrap:anywhere;">
        Selecciona un fármaco e introduce los parámetros para calcular.
    </div>
    <details hidden id="ivSourceDetails" style="margin-top: 16px;">
        <summary style="cursor:pointer;font-weight:600;">Fuentes de la indicación y preparación</summary>
        <ul id="ivSources" style="padding-left:22px;margin-top:8px;"></ul>
    </details>
</div>`;
}
