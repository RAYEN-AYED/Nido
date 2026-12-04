"""Tests de bout en bout de Nido (Playwright, Chromium).

Lancement : python tests/test_e2e.py
Chaque scénario est joué en desktop (1440x900) puis en mobile (390x844).
Le rapport est écrit dans tests/RESULTATS.md.
"""
import pathlib
import re
import sys
import time
from datetime import datetime

from playwright.sync_api import sync_playwright, expect

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / "index.html").as_uri()
FORMATS = {
    "desktop": {"viewport": {"width": 1440, "height": 900}},
    "mobile": {"viewport": {"width": 390, "height": 844}, "is_mobile": True, "has_touch": True, "device_scale_factor": 2},
}


def is_mobile(page):
    return page.viewport_size["width"] < 760


def cards(page):
    return page.locator("#grid .card")


def go_nav(page, label):
    if is_mobile(page):
        page.click("#menuBtn")
        expect(page.locator("#nav")).to_have_class(re.compile("open"))
    page.click(f"#nav >> text={label}")


# ---------------- Scénarios ----------------

def t_load(page):
    expect(page).to_have_title(re.compile("Nido"))
    expect(cards(page)).to_have_count(12)
    expect(page.locator("#resultCount")).to_have_text("12 biens")
    expect(page.locator("#pins .pin")).to_have_count(12)


def t_photos(page):
    imgs = page.locator("#grid img.art")
    expect(imgs).to_have_count(12)
    for i in range(12):
        imgs.nth(i).scroll_into_view_if_needed()
    page.wait_for_function("[...document.querySelectorAll('#grid img.art, .hero img.art')].every(i => i.complete && i.naturalWidth >= 1000)", timeout=10000)
    alts = page.eval_on_selector_all("#grid img.art", "els => els.map(e => e.alt)")
    assert all(len(a) > 10 for a in alts), alts
    expect(page.locator(".foot .credit")).to_contain_text("Unsplash")


def t_counters(page):
    expect(page.locator(".count").nth(0)).to_have_text(re.compile(r"1\s?240"), timeout=4000)
    expect(page.locator(".count").nth(1)).to_have_text("98")


def t_overflow(page):
    for sel in ["#biens", "#carte", "#simulateur", "#visite"]:
        page.locator(sel).scroll_into_view_if_needed()
        w = page.evaluate("document.documentElement.scrollWidth")
        assert w <= page.viewport_size["width"], f"débordement {w}px dans {sel}"


def t_search(page):
    page.fill("#query", "riviere")
    expect(cards(page)).to_have_count(1)
    expect(cards(page).first).to_contain_text("Rive Verte")
    page.fill("#query", "PISCINE")
    expect(cards(page)).to_have_count(2)
    page.fill("#query", "arts maison")
    expect(cards(page)).to_have_count(1)
    expect(page.locator("#resultCount")).to_have_text("1 bien")


def t_type_filter(page):
    page.click("#typeChips [data-type='Villa']")
    expect(cards(page)).to_have_count(2)
    expect(page.locator("#typeChips [data-type='Villa']")).to_have_attribute("aria-checked", "true")
    page.focus("#typeChips [data-type='Villa']")
    page.keyboard.press("ArrowRight")
    expect(page.locator("#typeChips [data-type='Loft']")).to_have_attribute("aria-checked", "true")
    expect(cards(page)).to_have_count(2)
    page.keyboard.press("Home")
    expect(cards(page)).to_have_count(12)


def t_budget_rooms(page):
    page.locator("#budget").fill("400000")
    expect(page.locator("#budgetOut")).to_contain_text("400")
    prices = page.eval_on_selector_all("#grid .card__price", "els => els.map(e => parseInt(e.firstChild.textContent.replace(/\\D/g, '')))")
    assert prices and max(prices) <= 400000
    page.select_option("#rooms", "3")
    expect(cards(page)).to_have_count(2)
    expect(page.locator("#pins .pin")).to_have_count(2)


def t_sort(page):
    page.select_option("#sort", "price-asc")
    prices = page.eval_on_selector_all("#grid .card__price", "els => els.map(e => parseInt(e.firstChild.textContent.replace(/\\D/g, '')))")
    assert prices == sorted(prices)
    page.select_option("#sort", "price-desc")
    prices = page.eval_on_selector_all("#grid .card__price", "els => els.map(e => parseInt(e.firstChild.textContent.replace(/\\D/g, '')))")
    assert prices == sorted(prices, reverse=True)
    page.select_option("#sort", "area")
    expect(cards(page).first).to_contain_text("Villa Belvédère")


def t_empty(page):
    page.fill("#query", "chateau medieval")
    expect(cards(page)).to_have_count(0)
    expect(page.locator("#empty")).to_be_visible()
    page.click("#resetFilters")
    expect(cards(page)).to_have_count(12)
    expect(page.locator("#query")).to_have_value("")


def t_hero_search(page):
    page.fill("#heroQuery", "port")
    page.select_option("#heroBudget", "800000")
    page.click("#heroSearch button[type=submit]")
    expect(cards(page)).to_have_count(2)
    expect(page.locator("#query")).to_have_value("port")
    page.wait_for_function("document.querySelector('#biens').getBoundingClientRect().top < 300")


def t_favorites(page):
    page.click("#grid .card[data-id='p3'] .fav")
    page.click("#grid .card[data-id='p6'] .fav")
    expect(page.locator("#favCount")).to_have_text("2")
    expect(page.locator("#grid .card[data-id='p3'] .fav")).to_have_attribute("aria-pressed", "true")
    expect(page.locator("#toast")).to_have_class(re.compile("show"))
    page.click("#favOnly")
    expect(cards(page)).to_have_count(2)
    page.click("#grid .card[data-id='p6'] .fav")
    expect(cards(page)).to_have_count(1)
    page.reload()
    expect(page.locator("#favCount")).to_have_text("1")
    page.click("#favFilterTop")
    expect(cards(page)).to_have_count(1)
    expect(page.locator("#favOnly")).to_have_attribute("aria-pressed", "true")


def t_modal(page):
    page.click("#grid .card[data-id='p1'] .card__open")
    modal = page.locator("#propModal")
    expect(modal).to_be_visible()
    expect(page.locator("#pmTitle")).to_have_text("Loft des Arts")
    expect(page.locator(".pm__energy .e.on")).to_have_text("C")
    page.keyboard.press("Escape")
    expect(modal).to_be_hidden()
    expect(page.locator("#grid .card[data-id='p1'] .card__open")).to_be_focused()
    page.click("#grid .card[data-id='p2'] .card__media")
    expect(page.locator("#pmTitle")).to_have_text("Villa Belvédère")
    page.click("#propModal .modal__close")
    expect(modal).to_be_hidden()


def t_modal_focus_trap(page):
    page.click("#grid .card[data-id='p4'] .card__open")
    expect(page.locator("#propModal .modal__close")).to_be_focused()
    for _ in range(8):
        page.keyboard.press("Tab")
        inside = page.evaluate("document.querySelector('#propModal').contains(document.activeElement)")
        assert inside
    page.keyboard.press("Shift+Tab")
    assert page.evaluate("document.querySelector('#propModal').contains(document.activeElement)")


def t_modal_fav(page):
    page.click("#grid .card[data-id='p5'] .card__open")
    page.click("[data-pmfav]")
    expect(page.locator("[data-pmfav]")).to_have_attribute("aria-pressed", "true")
    expect(page.locator("#favCount")).to_have_text("1")
    page.keyboard.press("Escape")
    expect(page.locator("#grid .card[data-id='p5'] .fav")).to_have_attribute("aria-pressed", "true")


def t_compare(page):
    expect(page.locator("#compareBar")).to_be_hidden()
    page.check("#grid .card[data-id='p1'] [data-cmp]")
    expect(page.locator("#compareBar")).to_be_visible()
    expect(page.locator("#compareOpen")).to_be_disabled()
    page.check("#grid .card[data-id='p3'] [data-cmp]")
    page.check("#grid .card[data-id='p6'] [data-cmp]")
    expect(page.locator("#compareN")).to_have_text("3")
    page.locator("#grid .card[data-id='p2'] [data-cmp]").click()
    expect(page.locator("#grid .card[data-id='p2'] [data-cmp]")).not_to_be_checked()
    expect(page.locator("#toast")).to_contain_text("Trois biens maximum")
    page.click("#compareOpen")
    expect(page.locator("#cmpModal")).to_be_visible()
    expect(page.locator(".cmp__head")).to_have_count(3)
    expect(page.locator(".cmp__cell.best").first).to_be_visible()
    assert "289" in page.locator(".cmp__cell.best").first.inner_text()
    page.keyboard.press("Escape")
    page.click("#compareClear")
    expect(page.locator("#compareBar")).to_be_hidden()
    expect(page.locator("#grid [data-cmp]:checked")).to_have_count(0)


def t_map(page):
    go_nav(page, "Carte")
    page.click("#pins [data-pin='p6']")
    expect(page.locator("#pins [data-pin='p6']")).to_have_class(re.compile("active"))
    expect(page.locator("#mapCard h3")).to_have_text("Penthouse Vieux-Port")
    page.click("#pins [data-pin='p4']")
    expect(page.locator("#pins .pin.active")).to_have_count(1)
    expect(page.locator("#mapCard h3")).to_have_text("Maison des Hauts")
    page.click("[data-open-map]")
    expect(page.locator("#pmTitle")).to_have_text("Maison des Hauts")


def t_map_follows_filters(page):
    page.click("#typeChips [data-type='Maison']")
    expect(page.locator("#pins .pin")).to_have_count(3)
    expect(page.locator("#pinCount")).to_have_text("3")
    page.locator("#pins [data-pin='p4']").focus()
    page.keyboard.press("Enter")
    expect(page.locator("#mapCard h3")).to_have_text("Maison des Hauts")
    page.click("#typeChips [data-type='Villa']")
    expect(page.locator("#mapCard .map-card__hint")).to_be_visible()


def t_calc(page):
    expect(page.locator("#monthly")).to_have_text(re.compile(r"2\s?023"), timeout=3000)
    page.click("#cYears [data-years='25']")
    expect(page.locator("#monthly")).to_have_text(re.compile(r"1\s?743"), timeout=3000)
    page.locator("#cRate").fill("2")
    expect(page.locator("#cRateOut")).to_have_text("2,00 %")
    page.locator("#cDown").fill("110000")
    expect(page.locator("#loanAmt")).to_contain_text("302")
    expect(page.locator("#monthly")).to_have_text(re.compile(r"1\s?280"), timeout=3000)
    expect(page.locator("#bars .bar")).to_have_count(26)


def t_calc_keyboard_price(page):
    page.locator("#cYears [data-years='20']").focus()
    page.keyboard.press("ArrowLeft")
    expect(page.locator("#cYears [data-years='15']")).to_have_attribute("aria-checked", "true")
    expect(page.locator("#bars .bar")).to_have_count(16)
    page.fill("#cPrice", "1000")
    expect(page.locator("#cPrice").locator("xpath=ancestor::label")).to_have_class(re.compile("invalid"))
    page.fill("#cPrice", "250000")
    expect(page.locator("#cPrice").locator("xpath=ancestor::label")).not_to_have_class(re.compile("invalid"))


def t_modal_to_sim(page):
    page.click("#grid .card[data-id='p2'] .card__open")
    page.click("[data-sim]")
    expect(page.locator("#propModal")).to_be_hidden()
    expect(page.locator("#cPrice")).to_have_value("1080000")
    expect(page.locator("#cDownOut")).to_contain_text("160")


def t_visit_errors(page):
    go_nav(page, "Visite")
    page.click("#visitForm button[type=submit]")
    for e in ["#vPropErr", "#vNameErr", "#vPhoneErr", "#vEmailErr", "#vConsentErr", "#vSlotErr"]:
        expect(page.locator(e)).not_to_be_empty()
    expect(page.locator("#vProp")).to_be_focused()
    page.fill("#vPhone", "12345")
    page.fill("#vEmail", "pas-un-mail")
    page.click("#visitForm button[type=submit]")
    expect(page.locator("#vPhoneErr")).to_contain_text("invalide")
    expect(page.locator("#vEmailErr")).to_contain_text("invalide")
    expect(page.locator("#okModal")).to_be_hidden()


def t_visit_slots(page):
    expect(page.locator("#slots .slots__hint")).to_be_visible()
    page.click("#days [data-day='1']")
    expect(page.locator("#slots [data-slot]")).to_have_count(6)
    disabled = page.locator("#slots [data-slot]:disabled").count()
    assert disabled >= 1
    page.locator("#slots [data-slot]:not([disabled])").first.click()
    expect(page.locator("#visitSummary")).to_have_class(re.compile("on"))
    page.locator("#days [data-day='1']").focus()
    page.keyboard.press("ArrowRight")
    expect(page.locator("#days [data-day='2']")).to_have_attribute("aria-checked", "true")
    expect(page.locator("#visitSummary")).to_contain_text("choisissez un créneau")


def t_visit_success(page):
    page.click("#days [data-day='0']")
    page.locator("#slots [data-slot]:not([disabled])").nth(1).click()
    page.select_option("#vProp", "p7")
    page.fill("#vName", "Camille Laurent")
    page.fill("#vPhone", "06 12 34 56 78")
    page.fill("#vEmail", "camille@exemple.fr")
    page.check("#vConsent")
    page.click("#visitForm button[type=submit]")
    expect(page.locator("#okModal")).to_be_visible()
    expect(page.locator("#okText")).to_contain_text("Maison de ville Arts")
    expect(page.locator("#okRef")).to_have_text(re.compile(r"^NID-\d{6}-07$"))
    page.click("#okModal .btn")
    expect(page.locator("#okModal")).to_be_hidden()
    expect(page.locator("#vName")).to_have_value("")
    expect(page.locator("#visitSummary")).to_have_text("Aucun créneau choisi.")


def t_modal_to_visit(page):
    page.click("#grid .card[data-id='p8'] .card__open")
    page.click("[data-visit]")
    expect(page.locator("#propModal")).to_be_hidden()
    expect(page.locator("#vProp")).to_have_value("p8")


def t_theme(page):
    page.emulate_media(color_scheme="light")
    before = page.evaluate("getComputedStyle(document.body).backgroundColor")
    page.click("#themeToggle")
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    expect(page.locator("#themeToggle")).to_have_attribute("aria-pressed", "true")
    page.wait_for_timeout(500)
    after = page.evaluate("getComputedStyle(document.body).backgroundColor")
    assert before != after
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    page.click("#themeToggle")
    page.reload()
    expect(page.locator("html")).to_have_attribute("data-theme", "light")


def t_nav(page):
    go_nav(page, "Simulateur")
    page.wait_for_function("Math.abs(document.querySelector('#simulateur').getBoundingClientRect().top) < 140")
    if is_mobile(page):
        expect(page.locator("#nav")).not_to_have_class(re.compile("open"))
        expect(page.locator("#menuBtn")).to_have_attribute("aria-expanded", "false")


def t_skip_link(page):
    page.keyboard.press("Tab")
    expect(page.locator(".skip")).to_be_focused()
    page.keyboard.press("Enter")
    page.wait_for_function("location.hash === '#biens'")


def t_touch_targets(page):
    page.wait_for_timeout(900)
    small = page.evaluate("""() => [...document.querySelectorAll('button, a, input[type=range], select')]
        .filter(e => e.offsetParent !== null && !e.closest('.card__title') && !e.classList.contains('skip'))
        .map(e => { const r = e.getBoundingClientRect(); return [e.id || e.className || e.tagName, r.width, r.height]; })
        .filter(([, w, h]) => w > 0 && (w < 24 || h < 24))""")
    assert not small, small


def t_contrast(page):
    for theme in ["light", "dark"]:
        page.evaluate(f"document.documentElement.setAttribute('data-theme','{theme}')")
        page.wait_for_timeout(700)
        ratio = page.evaluate("""() => {
          const L = c => { const [r,g,b] = c.match(/\\d+/g).slice(0,3).map(v => { v/=255; return v<=.03928? v/12.92 : Math.pow((v+.055)/1.055, 2.4); }); return .2126*r+.7152*g+.0722*b; };
          const pairs = [['.lead', 'body'], ['.btn--accent', '.btn--accent'], ['.card__where', '.card']];
          return pairs.map(([fg, bg]) => {
            const f = getComputedStyle(document.querySelector(fg)).color;
            const b = getComputedStyle(document.querySelector(bg)).backgroundColor;
            const a = L(f), c = L(b); return (Math.max(a,c)+.05)/(Math.min(a,c)+.05);
          });
        }""")
        assert min(ratio) >= 4.5, (theme, ratio)


SCENARIOS = [
    ("Chargement : 12 biens et 12 repères", t_load),
    ("Photos chargées, texte alternatif et crédit", t_photos),
    ("Compteurs animés du hero", t_counters),
    ("Aucun débordement horizontal", t_overflow),
    ("Recherche sans accents ni majuscules", t_search),
    ("Filtre par type (souris + clavier)", t_type_filter),
    ("Budget maximum et nombre de pièces", t_budget_rooms),
    ("Tri prix / surface", t_sort),
    ("État vide et réinitialisation", t_empty),
    ("Recherche depuis le hero", t_hero_search),
    ("Favoris, filtre et mémorisation", t_favorites),
    ("Fiche bien : ouverture, Échap, fermeture", t_modal),
    ("Fiche bien : focus piégé", t_modal_focus_trap),
    ("Fiche bien : ajout aux favoris", t_modal_fav),
    ("Comparateur : limite de 3 et meilleurs scores", t_compare),
    ("Carte : repères et fiche liée", t_map),
    ("Carte synchronisée avec les filtres + clavier", t_map_follows_filters),
    ("Simulateur : durée, taux, apport", t_calc),
    ("Simulateur : clavier et prix invalide", t_calc_keyboard_price),
    ("Fiche bien → simulateur pré-rempli", t_modal_to_sim),
    ("Visite : erreurs de validation", t_visit_errors),
    ("Visite : jours et créneaux", t_visit_slots),
    ("Visite : confirmation et référence", t_visit_success),
    ("Fiche bien → visite pré-remplie", t_modal_to_visit),
    ("Thème clair / sombre mémorisé", t_theme),
    ("Navigation vers les sections", t_nav),
    ("Lien d'évitement au clavier", t_skip_link),
    ("Cibles tactiles suffisantes", t_touch_targets),
    ("Contrastes de texte (clair + sombre)", t_contrast),
]


def main():
    results = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for fmt, opts in FORMATS.items():
            for name, fn in SCENARIOS:
                ctx = browser.new_context(**opts)
                page = ctx.new_page()
                logs = []
                page.on("console", lambda m: logs.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
                page.on("pageerror", lambda e: logs.append(f"pageerror: {e}"))
                t0 = time.time()
                ok, err = True, ""
                try:
                    page.goto(URL)
                    fn(page)
                    if logs:
                        raise AssertionError("console : " + " | ".join(logs))
                except Exception as e:
                    ok, err = False, str(e).splitlines()[0][:300]
                results.append((fmt, name, ok, time.time() - t0, err))
                print(("OK  " if ok else "FAIL"), fmt, name, err)
                ctx.close()
        browser.close()

    passed = sum(1 for r in results if r[2])
    total = len(results)
    lines = [
        "# Résultats des tests — Nido", "",
        f"Date : {datetime.now():%Y-%m-%d %H:%M}  ",
        "Navigateur : Chromium (Playwright)  ",
        f"Scénarios : {len(SCENARIOS)} × 2 formats (desktop 1440×900, mobile 390×844)", "",
        f"**Résultat : {passed}/{total} réussis ({round(100 * passed / total)} %)**", "",
        "Chaque scénario vérifie aussi l'absence d'erreur et d'avertissement dans la console.", "",
        "| Format | Scénario | Résultat | Durée |", "|---|---|---|---|",
    ]
    for fmt, name, ok, d, err in results:
        lines.append(f"| {fmt} | {name} | {'✅' if ok else '❌ ' + err.replace('|', '/')} | {d:.1f} s |")
    (ROOT / "tests" / "RESULTATS.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"\n{passed}/{total}")
    sys.exit(0 if passed == total else 1)


if __name__ == "__main__":
    main()
