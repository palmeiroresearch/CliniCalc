// Glasgow Structured Assessment: https://www.glasgowcomascale.org/gcs-aid/
// Uso en adultos. Vía aérea en traumatismo craneal: NICE NG232, 1.4.7 y 1.8.7–1.8.9.
const GLASGOW_COMPONENTS = [
    {
        id: 'gcsEyes', key: 'eyes', letter: 'E', label: 'Apertura ocular',
        guide: 'Observa primero si abre los ojos espontáneamente. Si no, háblale o llámalo en voz alta. Si continúa sin abrirlos, valora la respuesta a presión física apropiada. Si una lesión o edema impide abrirlos, registra E–NT.',
        options: ['Sin apertura', 'A la presión', 'Al sonido', 'Espontánea']
    },
    {
        id: 'gcsVerbal', key: 'verbal', letter: 'V', label: 'Respuesta verbal',
        guide: 'Pregunta nombre, lugar y fecha. Una conversación coherente con desorientación puntúa 4. Palabras inteligibles aisladas puntúan 3 y gemidos o sonidos sin palabras puntúan 2. Adapta la comunicación ante barreras de idioma o audición. Si el tubo o la traqueostomía impide hablar, registra V–NT. Una respuesta escrita puede orientar el examen, pero no se suma como respuesta verbal.',
        options: ['Sin respuesta verbal', 'Sonidos sin palabras', 'Palabras aisladas', 'Confusa, conversación coherente', 'Orientada']
    },
    {
        id: 'gcsMotor', key: 'motor', letter: 'M', label: 'Mejor respuesta motora',
        guide: 'Pide una orden de dos pasos. Si no la cumple, aplica un estímulo físico apropiado y observa ambos lados. Localizar (5) implica dirigir la mano hacia un estímulo en cabeza o cuello y elevarla por encima de la clavícula. La retirada rápida del brazo corresponde a flexión normal (4). Registra la mejor respuesta y documenta cualquier asimetría. Si el bloqueo neuromuscular u otro impedimento hace imposible valorarla, registra M–NT.',
        options: ['Sin movimiento', 'Extensión', 'Flexión anormal', 'Flexión normal (retirada)', 'Localiza el estímulo', 'Obedece órdenes']
    }
];

function createGlasgowForm() {
    const fields = GLASGOW_COMPONENTS.map(({ id, letter, label, guide, options }) => `
        <div class="form-group" style="margin-bottom: 16px;">
            <label for="${id}" style="font-weight: 700;">${letter} · ${label}</label>
            <details style="margin: 4px 0 8px; font-size: 14px;">
                <summary style="cursor: pointer; color: var(--text-secondary);">¿Cómo explorar?</summary>
                <p style="margin-top: 6px;">${guide}</p>
            </details>
            <select id="${id}" class="form-input" required>
                <option value="">Seleccionar respuesta</option>
                ${options.map((option, index) => `<option value="${index + 1}">${index + 1} – ${option}</option>`).join('')}
                <option value="NT">NT – No evaluable</option>
                ${letter === 'V' ? '<option value="tube">NT – Intubación o traqueostomía que impide hablar</option>' : ''}
            </select>
        </div>
    `).join('');

    return `
        <p style="margin-bottom: 12px;">Antes de puntuar, identifica factores que interfieren. Observa la respuesta espontánea, estimula si hace falta y registra la mejor respuesta de cada componente. Usa 1 cuando pudiste explorar la respuesta y estuvo ausente.</p>
        <form id="glasgowForm" onsubmit="calculateGlasgow(event)" onchange="updateGlasgowTotal()">
            ${fields}
            <div id="glasgowTotalDisplay" role="status" style="background: var(--bg-secondary); padding: 12px; border-radius: 12px; margin-bottom: 12px; text-align: center;">
                Selecciona las tres respuestas
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%;">Calcular y guardar</button>
        </form>
        <div id="glasgowResult" style="margin-top: 16px;" hidden></div>
        <details style="margin-top: 16px;">
            <summary style="cursor: pointer; font-weight: 600;">Perlas clínicas y fuentes</summary>
            <ul style="padding-left: 22px; margin-top: 8px;">
                <li>Comunica E, V y M por separado. Si algún componente es NT, informa los disponibles, el impedimento y su evolución. Ejemplo: E3 V–NT M6, verbal no evaluable por intubación.</li>
                <li>En traumatismo craneal con GCS ≤8, solicita apoyo temprano de un profesional entrenado en vía aérea avanzada. NICE indica intubación y ventilación si ese paciente requiere traslado a una unidad de neurociencias.</li>
                <li>Valora también los reflejos protectores, la oxigenación y la ventilación. La pérdida de protección de la vía aérea o la insuficiencia ventilatoria requieren atención urgente incluso con un total superior a 8.</li>
                <li>Repite la exploración y documenta la tendencia, el efecto de sedantes o bloqueo neuromuscular, las pupilas y la asimetría motora. Un deterioro neurológico requiere reevaluación urgente.</li>
            </ul>
            <p style="margin-top: 8px;"><a href="https://www.glasgowcomascale.org/gcs-aid/" target="_blank" rel="noopener">Ficha oficial de Glasgow</a> · <a href="https://www.glasgowcomascale.org/faq/" target="_blank" rel="noopener">Componentes no evaluables</a> · <a href="https://www.nice.org.uk/guidance/ng232/chapter/Recommendations" target="_blank" rel="noopener">NICE NG232</a></p>
        </details>
    `;
}

function readGlasgowInputs() {
    return Object.fromEntries(GLASGOW_COMPONENTS.map(({ id, key }) => {
        const value = document.getElementById(id).value;
        return [key, /^\d+$/.test(value) ? Number(value) : value];
    }));
}

function updateGlasgowTotal() {
    const display = document.getElementById('glasgowTotalDisplay');
    if (!display) return;
    const result = Calculators.calculateGlasgow(readGlasgowInputs());
    display.textContent = result.error || (result.total === null
        ? `${result.notation} · Sin total`
        : `${result.notation} · ${result.total}/15`);
    document.getElementById('glasgowResult').hidden = true;
}

function renderGlasgowResult(result) {
    return `
        <div class="result-card" style="background: var(--bg-secondary); border-left: 4px solid var(--${result.interpretation.color}); padding: 16px;">
            <div style="font-size: 22px; font-weight: 800;">${result.notation}</div>
            <h4 style="margin-top: 4px;">${result.total === null ? 'Sin total · componente no evaluable' : `GCS ${result.total}/15`}</h4>
            <p style="margin-top: 8px;">${result.interpretation.description}</p>
        </div>
    `;
}

function getGlasgowHistoryResult(item) {
    if (item.calculatorId !== 18 || !item.inputs) return null;
    const result = Calculators.calculateGlasgow(item.inputs);
    return result.error ? null : result;
}

function calculateGlasgow(event) {
    event.preventDefault();
    const inputs = readGlasgowInputs();
    const result = Calculators.calculateGlasgow(inputs);
    const container = document.getElementById('glasgowResult');
    if (result.error) {
        container.textContent = result.error;
        container.hidden = false;
        return;
    }

    container.innerHTML = renderGlasgowResult(result) + `
        <button type="button" class="btn btn-secondary" onclick="document.getElementById('glasgowForm').reset(); updateGlasgowTotal();" style="width: 100%; margin-top: 12px;">Nueva evaluación</button>
    `;
    container.hidden = false;
    Storage.addToHistory({ calculatorId: 18, calculatorName: 'Glasgow', inputs, result, interpretation: result.interpretation });
}
