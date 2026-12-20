"""Con la PWA en 127.0.0.1:8000, ejecutar python3 tests/ivcalc_browser.py.
Requiere Playwright y Chromium. Datos sintéticos, sin validación clínica.
"""
import math
import os
import shutil
from playwright.sync_api import sync_playwright


def run(browser):
    context = browser.new_context(locale="es-ES", viewport={"width": 375, "height": 812})
    context.grant_permissions(["clipboard-read", "clipboard-write"], origin="http://127.0.0.1:8000")
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto("http://127.0.0.1:8000/")
    page.wait_for_function("navigator.serviceWorker.controller && getComputedStyle(splashScreen).display === 'none'")
    page.evaluate("openCalculator(29)")
    rate = page.locator("#ivResult .result-card")
    confirm = page.locator("#ivConfirm")
    alert = page.locator("#ivResult [role=alert]")

    def enter(**fields):
        for name, value in fields.items():
            page.fill("#iv" + name, str(value))
            assert rate.count() == 0, name

    def check_rate(expected):
        assert confirm.count() == 1, page.inner_text("#ivResult")
        confirm.click()
        value, unit = rate.inner_text().split()
        assert unit == "mL/h"
        assert math.isclose(float(value.replace(",", ".")), expected, rel_tol=5e-6), value

    count = 0
    for drug in page.evaluate("ALL_IV_DRUGS"):
        page.click("#ivDrugBtn")
        page.locator('.iv-drug-overlay [onclick^="selectIVDrug"]').filter(has_text=drug["name"]).click()
        assert not any(page.input_value("#iv" + k) for k in ["Amount", "Volume", "Dose", "Label", "Weight"])
        assert not rate.count()
        amount = drug["defaultAmount"]
        volume = drug["defaultVolume"]
        concentration = amount * (1000 if drug["defaultAmountUnit"] == "mg" else 1) / volume
        enter(Amount=amount, Volume=volume, Label=concentration)
        for index, ref in enumerate(drug["indications"]):
            page.select_option("#ivIndication", str(index))
            assert not rate.count() and not page.input_value("#ivDose")
            assert page.locator("#ivSources a").count() == len(ref["sources"]) + 1
            assert ("Sin intervalo verificado" in page.inner_text("#ivDoseRange")) == (not ref["rangeDocumented"])
            unit = ref["doseUnit"]
            assert page.input_value("#ivDoseUnit") == unit
            if "/kg/" in unit:
                enter(Weight=70)
            enter(Dose=ref["doseStart"])
            assert not alert.count()
            if drug.get("warning"):
                assert drug["warning"] in page.inner_text("#ivResult")
            hourly = ref["doseStart"] * (70 if "/kg/" in unit else 1) * (60 if unit.endswith("min") else 1)
            check_rate(hourly * (1000 if unit.startswith("mg") else 1) / concentration)
            enter(Dose=ref["doseMax"] * 2)
            assert "fuera" in alert.inner_text()
            count += 1
            if drug["id"] == "fenilefrina" or (drug["id"] == "nitroprusiato" and index == 0):
                assert not confirm.count()
    assert count == 25
    page.evaluate("selectIVDrug('levosimendan')")
    enter(Amount="12,5", Volume=125, Label=100, Dose="0,1", Weight=70)
    assert "precipitación" in alert.inner_text() and not confirm.count()
    page.evaluate("selectIVDrug('fenilefrina')")
    enter(Amount=20, Volume=250, Label=80, Weight=160)
    page.select_option("#ivDoseUnit", "µg/min")
    enter(Dose=200)
    check_rate(150)
    enter(Dose=201)
    assert "200 µg/min" in alert.inner_text() and not confirm.count()

    page.evaluate("selectIVDrug('norepinefrina')")
    enter(Amount="4,0", Volume="250,0", Weight=70, Label=16)
    for decimal in ["0,01", "0.01"]:
        enter(Dose="")
        page.locator("#ivDose").press_sequentially(decimal)
        assert page.input_value("#ivDose") == decimal
        check_rate(2.625)
    for text in ["0,01", "1\n2", "0..1"]:
        page.evaluate("text => navigator.clipboard.writeText(text)", text)
        page.locator("#ivDose").select_text()
        page.locator("#ivDose").press("Control+v")
        if text == "0,01":
            check_rate(2.625)
        else:
            assert not rate.count() and not confirm.count()
    for value in ("", "0", "0.1.2", "1,2.3", "1e-1", "001", "0,", "-1", "1 000", ".1", "1x"):
        enter(Dose=value)
        assert not confirm.count(), value

    enter(Dose="0,1", Weight="70,5")
    check_rate(26.4375)
    for field, bad, good in [("Weight", 700, 70), ("Volume", "0,5", 250),
                             ("Volume", 2001, 250), ("Label", 16000, 16), ("Amount", 0, 4)]:
        enter(**{field: bad})
        assert not confirm.count()
        enter(**{field: good})
        check_rate(26.25)
    for field, unit, value in [("Amount", "µg", 4000), ("Label", "mg/mL", "0,016"),
                               ("Dose", "µg/min", 7), ("Weight", "lb", 154)]:
        page.select_option("#iv" + field + "Unit", unit)
        assert not page.input_value("#iv" + field) and not rate.count() and not confirm.count()
        if field == "Amount":
            enter(Amount=4)
            assert not confirm.count() and "no coincide" in alert.inner_text()
        enter(**{field: value})
        check_rate(26.25)
    page.evaluate("selectIVDrug('dobutamina')")
    assert page.input_value("#ivWeightUnit") == "kg"
    enter(Amount=250)
    for width in [320, 375, 390, 430, 768]:
        page.set_viewport_size({"width": width, "height": 812})
        assert page.evaluate("ivAmount.clientWidth >= ivAmount.scrollWidth")
        assert page.evaluate("calculatorContent.clientWidth >= calculatorContent.scrollWidth")

    context.set_offline(True)
    assert page.reload().from_service_worker
    page.evaluate("openCalculator(29);selectIVDrug('vasopresina')")
    enter(Amount=20, Volume=100, Label="0,2", Dose="0,03")
    check_rate(9)
    page.select_option("#ivDoseUnit", "UI/hr")
    enter(Dose="1,8")
    check_rate(9)
    assert not errors, errors
    context.close()


if __name__ == "__main__":
    with sync_playwright() as playwright:
        for lang in ["en_US.UTF-8", "es_ES.UTF-8"]:
            chromium = playwright.chromium.launch(executable_path=shutil.which("chromium"),
                                                  env={**os.environ, "LANG": lang})
            run(chromium)
            chromium.close()
            print(lang, "OK: 25 indicaciones, decimales, límites, cambios de unidad, móvil y sin conexión")
