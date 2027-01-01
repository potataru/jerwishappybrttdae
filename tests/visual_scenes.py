"""Check scene art, interactive sprites and visible state changes on a phone viewport."""
import json
import os
from playwright.sync_api import sync_playwright

BASE = os.environ.get('JERVIS_TEST_BASE', 'http://127.0.0.1:3099/')


def saved_scene(browser, target, flags=None, puzzles=None, line=0):
    chapter = target.split('.')[0]
    state = {'version': 2, 'chapter': chapter, 'day': 2 if chapter in ('ch07', 'ch08', 'ch09') else 1,
             'phase': 'story', 'scene': target, 'line': line, 'view': 'scene', 'flags': flags or {},
             'visits': {}, 'decisions': {}, 'knowledge': [], 'journal': [], 'inventory': [],
             'firstHelper': None, 'trust': {}, 'puzzles': puzzles or {}}
    context = browser.new_context(viewport={'width': 390, 'height': 844})
    context.add_init_script("localStorage.setItem('jervis.vn.save', JSON.stringify(" + json.dumps(state, ensure_ascii=False) + ")); localStorage.setItem('jervis.vn.preferences', JSON.stringify({speed:0,reducedMotion:true}));")
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.goto(BASE)
    page.locator('#continue-game').click()
    assert page.locator('#app').get_attribute('data-scene') == target
    return context, page, errors


def loaded(page):
    page.wait_for_function('''() => [...document.querySelectorAll('#scene-visuals img')]
      .every(img => img.complete && img.naturalWidth > 0)''')


def advance_until(page, target):
    for _ in range(30):
        if page.locator('#app').get_attribute('data-scene') == target:
            return
        page.locator('#advance').evaluate('(el) => el.click()')
    raise AssertionError(('scene did not reach', target, page.locator('#app').get_attribute('data-scene')))


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', headless=True, args=['--no-sandbox'])
    context, page, errors = saved_scene(browser, 'ch02.edge_hub')
    loaded(page)
    assert page.locator('[data-visual="flower-left"]').count() == 1
    assert page.locator('[data-visual="flower-right"]').count() == 1
    page.locator('[data-visual="flower-left"]').click()
    advance_until(page, 'ch02.edge_hub')
    assert page.locator('[data-visual="flower-left"]').count() == 0
    page.locator('[data-visual="flower-right"]').click()
    advance_until(page, 'ch02.edge_hub')
    page.locator('[data-visual="flower-third"]').click()
    advance_until(page, 'ch02.edge_hub')
    assert page.locator('[data-visual="tracks"]').count() == 1
    loaded(page)
    assert not errors, errors
    context.close()

    for target, visual in [
        ('ch03.intro', 'baby'), ('ch05.bedroom', 'food-bag'),
        ('ch05.feeding_action', 'food-bowl'), ('ch07.grow', 'fluxweed'),
        ('ch07.intro', 'silver-fertilizer'), ('ch08.sanctuary_hub', 'sanctuary-twig'),
        ('ch08.family_intro', 'adult-left'), ('ch09.party_hub', 'guest-eli'),
        ('ch09.wish', 'birthday-cake'), ('ch09.photo', 'photo-cake')]:
        context, page, errors = saved_scene(browser, target, line=7 if target=='ch09.photo' else 0)
        assert page.locator(f'[data-visual="{visual}"]').count() == 1, target
        loaded(page)
        if target == 'ch09.party_hub':
            assert page.locator('.party-guest').count() == 4
            assert page.locator('.party-sprite img').evaluate_all(
                "imgs => imgs.every(img => img.src.includes('/assets/sprites/'))")
            page.locator('[data-visual="guest-eli"]').click()
            assert page.locator('#app').get_attribute('data-scene') == 'ch09.talk_eli'
        if target == 'ch08.sanctuary_hub':
            page.locator('[data-visual="sanctuary-twig"]').click()
            assert page.locator('#app').get_attribute('data-scene') == 'ch08.bowtruckles'
        if target == 'ch09.wish':
            assert page.locator('[data-visual="birthday-cake"] img').get_attribute('src').endswith('birthday_cake_lit.png')
        if target == 'ch09.photo':
            assert page.locator('.portrait-photo img').count() == 5
        assert not errors, (target, errors)
        context.close()

    for target, count in [('ch04.creatures_book', 1), ('ch04.herbology_book', 2),
                          ('ch04.runes_intro', 3), ('ch06.crystal_book', 1)]:
        context, page, errors = saved_scene(browser, target)
        pictures = page.locator('#dialogue-card.book-page .book-illustrations img')
        assert pictures.count() == count, target
        page.wait_for_function('''() => [...document.querySelectorAll('.book-illustrations img')]
          .every(img => img.complete && img.naturalWidth > 0)''')
        assert not errors, (target, errors)
        context.close()

    context, page, errors = saved_scene(browser, 'ch06.mirrors')
    loaded(page)
    for number in (1, 2, 3):
        page.locator(f'[data-visual="mirror{number}"]').click()
    assert page.locator('.scene-rays.moonbeam path').get_attribute('d').endswith('L 52 57')
    page.locator('#choices [data-action="Направить_луч_на_кристалл"]').click()
    assert page.locator('#app').get_attribute('data-scene') == 'ch06.mirror_success'
    assert page.locator('[data-visual="charged-crystal"]').count() == 1
    assert page.locator('.mirror-object').count() == 0
    assert not errors, errors
    context.close()

    context, page, errors = saved_scene(browser, 'ch07.arch_hub',
                                        flags={'fluxweed_mature': True, 'crystal_charged': True})
    page.locator('[data-visual="rune-life"]').click()
    assert page.locator('#app').get_attribute('data-scene') == 'ch07.install_life'
    assert not errors, errors
    context.close()
    context, page, errors = saved_scene(browser, 'ch09.party_intro')
    assert page.locator('.party-guest').count() == 0
    assert page.locator('#background').get_attribute('src').endswith('corridor_day.webp')
    for _ in range(4): page.locator('#advance').click()
    assert page.locator('.party-guest').count() == 4
    assert page.locator('#background').get_attribute('src').endswith('birthday_room_evening.webp')
    assert not errors, errors
    context.close()
    for target, cut, bg in [('ch03.adi_first',6,'corridor_day'),('ch03.eli_first',6,'common_room_dialogue_day'),('ch03.ses_first',8,'greenhouse_dialogue'),('ch03.lina_first',7,'library_dialogue')]:
        context,page,errors=saved_scene(browser,target)
        assert page.locator('#background').get_attribute('src').endswith(bg+'.webp')
        assert page.locator('[data-visual="baby"]').count()==0
        while int(page.locator('#app').get_attribute('data-line')) < cut: page.locator('#advance').click()
        assert page.locator('#background').get_attribute('src').endswith('bedroom_day.webp')
        assert page.locator('[data-visual="baby"]').count()==1
        assert not errors,errors
        context.close()
    browser.close()
print('PASS scene visuals: flowers, tracks, books, feeding, growth, mirrors, sanctuary and party')
