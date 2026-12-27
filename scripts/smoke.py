"""Responsive browser smoke test. Install playwright as documented; never sends an email."""
import sys
from urllib.parse import urlencode, urlparse, parse_qs
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000/"
BASE = BASE.rstrip("/") + "/"

def require(value, message):
    assert value, message

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for width, height, mobile in [(1440, 900, False), (390, 844, True)]:
        ctx = browser.new_context(viewport={"width": width, "height": height}, is_mobile=mobile, has_touch=mobile, reduced_motion="reduce", accept_downloads=True)
        page = ctx.new_page()
        js_errors = []
        failed = []
        page.on("pageerror", lambda err: js_errors.append(str(err)))
        page.on("response", lambda res: failed.append(f"{res.status} {res.url}") if res.url.startswith(BASE) and res.status >= 400 else None)
        page.goto(BASE, wait_until="networkidle")
        require(page.get_by_role("heading", name="Full-stack Developer", exact=True).is_visible(), "EN heading missing")
        require(page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"horizontal overflow {width}")
        page.locator('main a[download]').first.scroll_into_view_if_needed()
        href = page.locator('main a[download]').first.get_attribute("href")
        require(href == urlparse(BASE).path.rstrip("/") + "/resume.pdf", f"bad EN CV path {href}")
        with page.expect_download() as dl:
            page.locator('main a[download]').first.click()
        require(dl.value.suggested_filename == "resume.pdf", "EN download wrong filename")
        require(dl.value.path().read_bytes().startswith(b"%PDF-"), "EN download is not PDF")
        page.get_by_role("button", name="mn", exact=True).click()
        require(page.locator("html").get_attribute("lang") == "mn", "Language switch failed")
        require(page.get_by_role("heading", name="Full-stack хөгжүүлэгч", exact=True).is_visible(), "MN heading missing")
        with page.expect_download() as dl:
            page.locator('main a[download]').first.click()
        require(dl.value.suggested_filename == "resume-mn.pdf", "MN download wrong filename")
        require(dl.value.path().read_bytes().startswith(b"%PDF-"), "MN download is not PDF")
        page.reload(wait_until="networkidle")
        require(page.locator("html").get_attribute("lang") == "mn", "Language preference not retained")
        page.get_by_role("button", name="en", exact=True).click()
        if mobile:
            page.get_by_role("button", name="Menu", exact=True).click()
            page.get_by_role("navigation").get_by_role("link", name="Projects", exact=True).filter(visible=True).last.click()
            require(page.get_by_role("button", name="Menu", exact=True).is_visible(), "mobile menu didn't close")
        work = page.locator("#work")
        work.get_by_role("button", name="Enterprise", exact=True).click()
        require(work.locator("article").count() == 2, "enterprise filter count mismatch")
        work.get_by_role("button", name="Automation", exact=True).click()
        require(work.get_by_role("heading", name="NOVA AI", exact=True).is_visible(), "automation filter missing NOVA")
        work.get_by_role("button", name="All", exact=True).click()
        work.get_by_role("button", name="Show all projects", exact=False).click()
        require(work.locator("article").count() == 13, "expanded project list count mismatch")
        for img in page.locator("img").all():
            img.scroll_into_view_if_needed()
        require(page.evaluate("Array.from(document.images).every(img => img.complete && img.naturalWidth > 0)"), "broken image")
        work.get_by_role("button", name="Show fewer projects", exact=True).click()
        require(work.locator("article").count() == 6, "featured project count mismatch")
        form=page.locator("#contact form")
        form.get_by_role("textbox", name="Your name").fill("Smoke Test")
        form.get_by_role("textbox", name="Your email").fill("test@example.com")
        form.get_by_role("textbox", name="Subject").fill("Smoke check")
        form.get_by_role("textbox", name="Message").fill("Draft only; do not send")
        form.get_by_role("button", name="Prepare email").click()
        require(form.get_by_role("status").is_visible(), "draft status absent")
        mail=form.get_by_role("link", name="Open in your email app").get_attribute("href")
        parsed=urlparse(mail)
        query=parse_qs(parsed.query)
        require(parsed.scheme=="mailto" and query["subject"]==["Smoke check"] and "Draft only; do not send" in query["body"][0], "draft payload incorrect")
        require(not js_errors, f"JS errors {js_errors}")
        require(not failed, f"unexpected HTTP errors {failed}")
        print(f"PASS {width}×{height}: 2 language PDFs, EN/MN persistence, 13 projects, filters, images, contact draft, no JS errors")
        ctx.close()
    browser.close()
