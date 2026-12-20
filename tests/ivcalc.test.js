// Ejecutar con node --test tests/ivcalc.test.js. Solo datos sintéticos.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const context = vm.createContext({});
for (const name of ['drugs-vasoactive', 'drug-index', 'iv-calculator']) {
    const path = join(__dirname, '..', 'js', 'ivcalc', name + '.js');
    vm.runInContext(readFileSync(path, 'utf8'), context, { filename: path });
}
const { getDrugById, calculateIVInfusion, matchesIVConcentration, parseIVDecimal } = context;
const drug = getDrugById('norepinefrina');
const base = {
    drug, indication: drug.indications[0], dose: 0.01, doseUnit: 'µg/kg/min',
    weight: 70, weightUnit: 'kg', amount: 4, amountUnit: 'mg', volume: 250
};
const calculate = changes => calculateIVInfusion({ ...base, ...changes });

test('rechaza alteraciones decimales', () => {
    for (const input of ['0.01', '0,01']) {
        assert.equal(parseIVDecimal(input), 0.01);
        assert.ok(Math.abs(calculate({ dose: parseIVDecimal(input) }).rate - 2.625) < 1e-12);
    }
    for (const input of ['001', '0,1.2', '1e-2', '1 000', '0.', '0', '-1', '1\n2']) {
        assert.ok(Number.isNaN(parseIVDecimal(input)), input);
    }
});

test('comprueba concentración de forma independiente y mantiene separadas UI y masa', () => {
    const result = calculate({});
    assert.ok(matchesIVConcentration(result, 16, 'µg/mL'));
    assert.ok(matchesIVConcentration(result, 0.016, 'mg/mL'));
    assert.ok(!matchesIVConcentration(result, 16, 'mg/mL'));
    assert.ok(!matchesIVConcentration(result, 0.016, 'UI/mL'));
    assert.ok(!matchesIVConcentration(calculate({ amountUnit: 'µg' }), 16, 'µg/mL'));
    assert.ok(matchesIVConcentration(calculate({ amount: 4000, amountUnit: 'µg' }), 16, 'µg/mL'));
});

test('aplica los límites al peso en kg y al volumen final', () => {
    for (const changes of [{ weight: 301 }, { weight: 662, weightUnit: 'lb' },
        { weight: 0 }, { weight: Infinity }, { volume: 0.5 }, { volume: 2001 },
        { amountUnit: 'UI' }, { dose: NaN }, { indication: getDrugById('dopamina').indications[0] }]) {
        assert.ok(calculate(changes).error);
    }
    assert.ok(calculate({ weight: 600, weightUnit: 'lb' }).rate > 0);
});

test('límites de dosis ponderal con orden absoluta y peso en libras', () => {
    const order = { weight: 170, weightUnit: 'lb', doseUnit: 'µg/min' };
    for (const dose of [0.771107029, 231.3321087]) {
        assert.equal(calculate({ ...order, dose }).outsideRange, false);
    }
    for (const dose of [0.7711, 231.333]) {
        assert.equal(calculate({ ...order, dose }).outsideRange, true);
    }
});

function forDrug(id, index, changes) {
    const selected = getDrugById(id);
    const indication = selected.indications[index];
    return calculate({
        drug: selected, indication, amount: selected.defaultAmount,
        volume: selected.defaultVolume, amountUnit: selected.defaultAmountUnit,
        doseUnit: indication.doseUnit, ...changes
    });
}

test('VASOSTRICT §2.2 distingue sepsis de poscardiotomía, también en UI/h', () => {
    const byHour = (index, dose) => forDrug('vasopresina', index, { dose, doseUnit: 'UI/hr' });
    assert.equal(byHour(0, 0.6).outsideRange, false);
    assert.equal(byHour(1, 0.6).outsideRange, true);
    assert.equal(byHour(0, 4.2).outsideRange, false);
    assert.equal(byHour(0, 4.3).outsideRange, true);
    assert.equal(byHour(1, 1.8).outsideRange, false);
    assert.equal(byHour(1, 6).outsideRange, false);
    assert.equal(byHour(1, 6.1).outsideRange, true);
});

test('fenilefrina perioperatoria: límite ponderal y límite absoluto en ambas indicaciones', () => {
    for (const index of [0, 1]) {
        const order = changes => forDrug('fenilefrina', index, changes);
        assert.equal(order({ dose: 1.4 }).stopReason, null);
        assert.ok(order({ dose: 1.41 }).stopReason);
        assert.ok(order({ dose: 6 }).stopReason);
        assert.equal(order({ weight: 160, dose: 200, doseUnit: 'µg/min' }).stopReason, null);
        assert.ok(order({ weight: 160, dose: 201, doseUnit: 'µg/min' }).stopReason);
        assert.ok(order({ weight: 160, dose: 1.3 }).stopReason);
    }
});

test('límites del concentrado de nitroprusiato y de la dilución de Simdax', () => {
    for (const index of [0, 1]) {
        assert.equal(forDrug('nitroprusiato', index, { dose: 10 }).stopReason, null);
        assert.ok(forDrug('nitroprusiato', index, { dose: 10.01 }).stopReason);
    }
    assert.equal(forDrug('levosimendan', 0, { dose: 0.1, volume: 250 }).stopReason, null);
    assert.ok(forDrug('levosimendan', 0, { dose: 0.1, volume: 249 }).stopReason);
});

test('ejemplos de ficha técnica de dopamina HCl y nitroglicerina en dextrosa', () => {
    const dopamine = forDrug('dopamina', 1, { amount: 200, volume: 250, weight: 60, dose: 2 });
    assert.ok(Math.abs(dopamine.rate - 9) < 1e-12);
    const nitrate = forDrug('nitroglicerina', 0, { amount: 25, volume: 250, dose: 30 });
    assert.ok(Math.abs(nitrate.rate - 18) < 1e-12);
});
