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

function calculateIVInfusion({ drug, indication, amount, amountUnit, volume, dose, doseUnit, weight, weightUnit }) {
    const positive = value => Number.isFinite(value) && value > 0;
    const unit = Object.hasOwn(IV_DOSE_UNITS, doseUnit) ? IV_DOSE_UNITS[doseUnit] : null;
    const reference = indication && IV_DOSE_UNITS[indication.doseUnit];
    if (!unit || !reference || !drug.amountUnits.includes(amountUnit) || !drug.doseUnits.includes(doseUnit)) {
        return { error: 'Revisa las unidades del fármaco, la preparación y la orden.' };
    }
    const base = amountUnit === 'UI' ? 'UI' : 'mg';
    if (base !== unit.base || base !== reference.base) {
        return { error: 'Las unidades de la preparación y la orden son incompatibles.' };
    }
    if (![amount, volume, dose].every(positive) || volume > 2000) {
        return { error: 'Introduce valores positivos y verifica el volumen final de la preparación (hasta 2000 mL).' };
    }

    const weightKg = weightUnit === 'lb' ? weight / 2.20462 : weight;
    if ((unit.perKg || reference.perKg) && (!['kg', 'lb'].includes(weightUnit) || !positive(weightKg))) {
        return { error: 'Introduce el peso y confirma si está en kg o lb.' };
    }

    const concentration = (amountUnit === 'µg' ? amount / 1000 : amount) / volume;
    const dosePerMin = dose * unit.factor * (unit.perKg ? weightKg : 1);
    const rate = dosePerMin / concentration * 60;
    if (![concentration, dosePerMin, rate].every(positive)) {
        return { error: 'El cálculo no produjo una tasa válida. Revisa los datos y las unidades.' };
    }

    const equivalent = dosePerMin / (reference.factor * (reference.perKg ? weightKg : 1));
    const tolerance = Math.abs(equivalent) * Number.EPSILON * 8;
    const outsideRange = equivalent < indication.doseMin - tolerance || equivalent > indication.doseMax + tolerance;
    return { rate, concentration, concentrationUnit: base + '/mL', equivalent, outsideRange };
}

function updateIVCalc() {
    const out = document.getElementById('ivResult');
    if (!out || !_ivSelectedDrug) return;

    const drug = _ivSelectedDrug;
    const indication = drug.indications[_ivSelectedIndicationIdx];
    const read = id => document.getElementById(id).value;
    const result = calculateIVInfusion({
        drug, indication,
        amount: Number(read('ivAmount')), amountUnit: read('ivAmountUnit'),
        volume: Number(read('ivVolume')), dose: Number(read('ivDose')),
        doseUnit: read('ivDoseUnit'), weight: Number(read('ivWeight')), weightUnit: read('ivWeightUnit')
    });

    const format = value => new Intl.NumberFormat('es', { maximumSignificantDigits: 4 }).format(value);
    const comparison = 'Referencia de la ficha: ' + indication.doseMin + '–' + indication.doseMax + ' ' + indication.doseUnit;
    document.getElementById('ivDoseRange').textContent = comparison;
    const outcome = result.error
        ? '<p role="status">' + result.error + '</p>'
        : '<div class="result-card" style="background:var(--bg-secondary);padding:16px;border-radius:12px;">' +
            '<strong style="font-size:26px;">' + format(result.rate) + ' mL/h</strong>' +
            '<p>Concentración final: ' + format(result.concentration) + ' ' + result.concentrationUnit + '</p>' +
            '<p>Dosis equivalente: ' + format(result.equivalent) + ' ' + indication.doseUnit + '</p></div>';
    const warning = result.outsideRange
        ? '<p role="alert" style="color:var(--danger);font-weight:700;margin:8px 0;">Dosis fuera de la referencia de la ficha. Verifica la orden y el protocolo antes de usar la tasa.</p>'
        : '';
    out.innerHTML = outcome + warning +
        '<p style="margin-top:10px;">' + indication.pearl + '</p>' +
        (indication.alert ? '<p style="margin-top:6px;color:var(--danger);">' + indication.alert + '</p>' : '');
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

    // Populate default concentration fields
    const amountEl = document.getElementById('ivAmount');
    const volEl    = document.getElementById('ivVolume');
    const unitEl   = document.getElementById('ivAmountUnit');
    const doseUnitEl = document.getElementById('ivDoseUnit');
    const weightRow  = document.getElementById('ivWeightRow');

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

    // Show/hide weight
    if (weightRow) weightRow.style.display = drug.weightBased ? 'flex' : 'none';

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
    _ivSelectedIndicationIdx = parseInt(idx);
    const indic = _ivSelectedDrug.indications[_ivSelectedIndicationIdx];
    if (!indic) return;

    const doseEl     = document.getElementById('ivDose');
    const doseUnitEl = document.getElementById('ivDoseUnit');
    const rangeEl    = document.getElementById('ivDoseRange');

    if (doseEl)     doseEl.value = '';
    if (doseUnitEl) {
        // Set correct unit for this indication
        Array.from(doseUnitEl.options).forEach(opt => {
            opt.selected = opt.value === indic.doseUnit;
        });
    }
    if (rangeEl) {
        rangeEl.textContent = `Referencia de la ficha: ${indic.doseMin}–${indic.doseMax} ${indic.doseUnit}`;
    }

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
            <strong>Infusión IV continua en adultos.</strong> Introduce la dosis prescrita, la cantidad total de fármaco y el volumen final de la etiqueta. Comprueba la concentración y las unidades con el protocolo local y la biblioteca de la bomba de infusión.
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

    <!-- INDICACIÓN -->
    <div id="ivIndicationRow" style="display:none;flex-direction:column;gap:4px;margin-bottom:14px;">
        <label style="font-size:12px;font-weight:600;color:var(--text-secondary);text-transform:uppercase;
                      letter-spacing:0.05em;">Indicación / Contexto clínico</label>
        <select id="ivIndication" class="form-input"
                onchange="selectIVIndication(this.value)" style="display:none;"></select>
    </div>

    <!-- PESO -->
    <div id="ivWeightRow" style="display:none;align-items:center;gap:10px;margin-bottom:14px;">
        <div style="flex:1;">
            <label style="display:block;font-size:12px;font-weight:600;color:var(--text-secondary);
                          text-transform:uppercase;letter-spacing:0.05em;margin-bottom:6px;">Peso corporal</label>
            <input type="number" id="ivWeight" class="form-input" min="1" max="300"
                   placeholder="ej. 70" oninput="updateIVCalc()" style="margin-bottom:0;">
        </div>
        <div style="padding-top:22px;">
            <select id="ivWeightUnit" class="form-input" onchange="document.getElementById('ivWeight').value=''; updateIVCalc()" style="flex-shrink:0;width:auto;min-width:72px;">
                <option value="kg">kg</option>
                <option value="lb">lb</option>
            </select>
        </div>
    </div>

    <!-- PREPARACIÓN (cantidad + volumen) -->
    <div style="font-size:12px;font-weight:700;color:var(--text-secondary);margin-bottom:10px;
                text-transform:uppercase;letter-spacing:0.05em;">Preparación de la solución</div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
        <div>
            <label style="display:block;font-size:12px;color:var(--text-tertiary);margin-bottom:4px;">
                Cantidad total de fármaco</label>
            <div style="display:flex;gap:6px;">
                <input type="number" id="ivAmount" class="form-input" min="0" step="any"
                       placeholder="ej. 4" oninput="updateIVCalc()" style="margin-bottom:0;flex:1;min-width:0;">
                <select id="ivAmountUnit" class="form-input" onchange="document.getElementById('ivAmount').value=''; updateIVCalc()" style="flex-shrink:0;width:auto;min-width:72px;">
                    <option value="mg">mg</option>
                </select>
            </div>
        </div>
        <div>
            <label style="display:block;font-size:12px;color:var(--text-tertiary);margin-bottom:4px;">
                Volumen final</label>
            <div style="display:flex;align-items:center;gap:6px;">
                <input type="number" id="ivVolume" class="form-input" min="1" max="2000"
                       placeholder="ej. 250" oninput="updateIVCalc()" style="margin-bottom:0;flex:1;min-width:0;">
                <span style="font-size:13px;color:var(--text-secondary);white-space:nowrap;">ml</span>
            </div>
        </div>
    </div>

    <!-- DOSIS -->
    <div style="font-size:12px;font-weight:700;color:var(--text-secondary);margin-bottom:10px;
                text-transform:uppercase;letter-spacing:0.05em;">Dosis prescrita</div>

    <div style="display:grid;grid-template-columns:1fr auto;align-items:end;gap:8px;margin-bottom:4px;">
        <div>
            <input type="number" id="ivDose" class="form-input" min="0" step="any"
                   placeholder="0" oninput="updateIVCalc()" style="margin-bottom:0;font-size:22px;
                   font-weight:700;text-align:center;padding:14px;">
        </div>
        <div>
            <select id="ivDoseUnit" class="form-input" onchange="document.getElementById('ivDose').value=''; updateIVCalc()" style="height:54px;">
                <option value="µg/kg/min">µg/kg/min</option>
                <option value="µg/kg/hr">µg/kg/hr</option>
                <option value="µg/min">µg/min</option>
                <option value="µg/hr">µg/hr</option>
                <option value="mg/kg/hr">mg/kg/hr</option>
                <option value="mg/kg/min">mg/kg/min</option>
                <option value="mg/hr">mg/hr</option>
                <option value="mg/min">mg/min</option>
                <option value="g/hr">g/hr</option>
                <option value="UI/hr">UI/hr</option>
                <option value="UI/min">UI/min</option>
                <option value="mEq/hr">mEq/hr</option>
            </select>
        </div>
    </div>
    <div id="ivDoseRange" style="font-size:11px;color:var(--text-tertiary);margin-bottom:16px;
                                  min-height:16px;"></div>

    <!-- RESULTADO (live) -->
    <div id="ivResult">
        <div style="text-align:center;padding:30px;color:var(--text-tertiary);font-size:13px;">
            Selecciona un fármaco e introduce los parámetros para calcular
        </div>
    </div>
    <details style="margin-top: 16px;">
        <summary style="cursor:pointer;font-weight:600;">Fuentes de la revisión</summary>
        <ul style="padding-left:22px;margin-top:8px;">
            <li><a href="https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026" target="_blank" rel="noopener">SSC 2026 · Sepsis y shock séptico</a></li>
            <li><a href="https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/algorithms/" target="_blank" rel="noopener">AHA 2025 · Bradicardia con pulso</a></li>
            <li><a href="https://www.ashp.org/pharmacy-practice/standardize-4-safety-initiative" target="_blank" rel="noopener">ASHP · Concentraciones estandarizadas</a></li>
            <li><a href="https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=0fdaee3c-2144-4ca7-9868-54d251f468c0&type=display" target="_blank" rel="noopener">Ficha de milrinona · Ajuste renal</a></li>
            <li><a href="https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2122b9c1-0af4-493b-82cc-63eee02f987f" target="_blank" rel="noopener">Ficha de nitroprusiato concentrado · Límites de infusión</a></li>
        </ul>
    </details>
</div>`;
}
