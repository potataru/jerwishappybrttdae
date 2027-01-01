"""Exercise the VI evening -> VII morning background in one browser session."""
import os
from playwright.sync_api import sync_playwright

BASE = os.environ.get('JERVIS_TEST_BASE', 'http://127.0.0.1:3099/')
NIGHT = 'bedroom_night.webp'
MORNING = 'bedroom_day.webp'


def scene(page):
    return page.locator('#app').get_attribute('data-scene')


def background(page, filename):
    img = page.locator('#background')
    img.evaluate('(el) => el.decode()')
    assert img.get_attribute('src').endswith(filename), (scene(page), img.get_attribute('src'))
    assert not img.is_hidden(), scene(page)
    assert img.evaluate('(el) => el.naturalWidth > 0'), scene(page)
    assert filename in page.locator('#backdrop').evaluate('(el) => el.style.backgroundImage')


def choice(page, label):
    buttons = page.locator('#choices [data-choice], #choices [data-action]')
    labels = [value.strip() for value in buttons.all_text_contents()]
    assert label in labels, (scene(page), label, labels)
    buttons.nth(labels.index(label)).evaluate('(el) => el.click()')


def advance_to_choice(page):
    while not page.locator('#choices [data-choice]').count():
        page.locator('#advance').click()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', headless=True, args=['--no-sandbox'])
    for width, height in [(360, 640), (390, 844)]:
        page = browser.new_page(viewport={'width': width, 'height': height})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(BASE)
        page.evaluate('''() => {
          const state={version:2,chapter:'ch06',day:1,phase:'story',scene:'ch06.intro',line:0,view:'scene',flags:{crystal_found:true},visits:{},decisions:{},knowledge:[],journal:[],inventory:['crystal_uncharged'],firstHelper:null,trust:{},puzzles:{}};
          localStorage.setItem('jervis.vn.save',JSON.stringify(state));
          localStorage.setItem('jervis.vn.preferences',JSON.stringify({speed:0,reducedMotion:false}));
        }''')
        page.reload()
        page.locator('#continue-game').click()
        assert scene(page) == 'ch06.intro'
        background(page, NIGHT)
        assert page.locator('#speaker').inner_text() == 'Зимний вечер'

        advance_to_choice(page)
        choice(page, 'Открыть справочник о магических кристаллах.')
        assert scene(page) == 'ch06.crystal_book'
        background(page, NIGHT)
        assert 'reading-book' in page.locator('#app').get_attribute('class')
        advance_to_choice(page)
        choice(page, 'Закрыть книгу.')
        assert scene(page) == 'ch06.moon'
        background(page, NIGHT)
        assert 'reading-book' not in page.locator('#app').get_attribute('class')
        assert page.locator('#story-art').is_hidden()

        advance_to_choice(page)
        choice(page, 'Зарядить кристалл.')
        assert scene(page) == 'ch06.mirrors'
        background(page, NIGHT)
        assert 'mirror-puzzle' in page.locator('#app').get_attribute('class')
        for number in (1, 2, 3):
            choice(page, f'Повернуть зеркало {number}')
        choice(page, 'Направить луч на кристалл')
        assert scene(page) == 'ch06.mirror_success'
        background(page, NIGHT)
        assert 'mirror-puzzle' not in page.locator('#app').get_attribute('class')
        assert not page.locator('#choices').evaluate('(el) => el.classList.contains("mirror-actions")')
        assert page.locator('#choices .mirror-beam, #choices .mirror-choice').count() == 0

        advance_to_choice(page)
        choice(page, 'Лечь спать.')
        assert scene(page) == 'ch06.night'
        background(page, NIGHT)
        advance_to_choice(page)
        choice(page, 'Погладить малыша.')
        while scene(page) != 'ch06.night':
            page.locator('#advance').click()
        advance_to_choice(page)
        choice(page, 'Лечь спать.')
        assert scene(page) == 'ch06.sleep'
        background(page, NIGHT)
        page.evaluate('''() => {
          window.fadeSeen = false;
          const fade = document.querySelector('#scene-fade');
          new MutationObserver(() => { if (fade.classList.contains('active')) window.fadeSeen = true; })
            .observe(fade, {attributes:true, attributeFilter:['class']});
        }''')
        while scene(page) == 'ch06.sleep':
            page.locator('#advance').click()
        assert page.evaluate('window.fadeSeen'), 'Sleep transition never faded to black'
        page.wait_for_function('document.querySelector("#app").dataset.scene === "ch07.intro"')
        page.wait_for_function('getComputedStyle(document.querySelector("#scene-fade")).opacity === "0"')
        background(page, MORNING)
        assert page.locator('#speaker').inner_text() == 'Зимнее утро'
        assert not page.locator('#app').evaluate('(el) => el.classList.contains("moonlit")')
        assert page.locator('#story-art').is_hidden()

        advance_to_choice(page)
        choice(page, 'Собрать удобрение.')
        assert scene(page) == 'ch07.collect_fertilizer'
        background(page, MORNING)
        page.reload()
        page.locator('#continue-game').click()
        assert scene(page) == 'ch07.collect_fertilizer'
        background(page, MORNING)
        for saved_scene, expected, layer in [
            ('ch06.crystal_book', NIGHT, 'reading-book'),
            ('ch06.mirrors', NIGHT, 'mirror-puzzle'),
            ('ch06.mirror_success', NIGHT, None),
            ('ch07.moon_greenhouse', 'greenhouse_overview_night.webp', None),
            ('ch07.return_baby', NIGHT, None),
        ]:
            saved_state = page.evaluate('''savedScene => {
              const state = JSON.parse(localStorage.getItem('jervis.vn.save'));
              state.chapter = savedScene.split('.')[0]; state.day = state.chapter === 'ch07' ? 2 : 1;
              state.scene = savedScene; state.line = 0;
              state.puzzles.mirror1 = true;
              return JSON.stringify(state);
            }''', saved_scene)
            context = browser.new_context(viewport={'width': width, 'height': height})
            context.add_init_script(f"localStorage.setItem('jervis.vn.save', {saved_state!r}); localStorage.setItem('jervis.vn.preferences', JSON.stringify({{speed:0,reducedMotion:true}}));")
            restored = context.new_page()
            restored.goto(BASE)
            restored.locator('#continue-game').click()
            assert scene(restored) == saved_scene, (saved_scene, scene(restored))
            background(restored, expected)
            classes = restored.locator('#app').get_attribute('class')
            assert (layer in classes) if layer else ('reading-book' not in classes and 'mirror-puzzle' not in classes)
            context.close()
        assert not errors, errors
        print(f'PASS backgrounds {width}x{height}: VI evening, book, mirrors, sleep, VII morning, saved loads')
        page.close()
    browser.close()
