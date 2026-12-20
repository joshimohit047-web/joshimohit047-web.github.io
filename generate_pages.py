#!/usr/bin/env python3
"""Generate detail pages, sitemap.xml and robots.txt from data/apps.json."""
import json, os, html

ROOT = os.path.dirname(os.path.abspath(__file__))

with open(os.path.join(ROOT, "data", "apps.json"), encoding="utf-8") as f:
    data = json.load(f)

site = data.get("site", {})
domain = site.get("domain", "https://example.com").rstrip("/")
apps = data.get("apps", [])

with open(os.path.join(ROOT, "detail", "template.html"), encoding="utf-8") as f:
    tpl = f.read()

def icon(app):
    ic = app.get("icon", app.get("name", "app"))
    if str(ic).startswith("http"):
        return ic
    return f"https://api.dicebear.com/7.x/shapes/svg?seed={html.escape(str(ic))}"

redirect_tpl = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>##NAME## — MoJo Store</title>
  <meta http-equiv="refresh" content="0; url=../detail.html?slug=##SLUG##">
  <link rel="canonical" href="#DOMAIN#/app/##SLUG##.html">
</head>
<body>
  <p style="font-family:sans-serif;text-align:center;padding-top:30vh">Redirecting to ##NAME##...</p>
  <script>
    window.location.replace("../detail.html?slug=##SLUG##");
  </script>
</body>
</html>'''

for app in apps:
    slug = app["slug"]
    feats = "".join(f"<li>{html.escape(x)}</li>" for x in app.get("features", []))
    page = (tpl
        .replace("##NAME##", html.escape(app["name"]))
        .replace("##VER##", html.escape(str(app.get("version", "-"))))
        .replace("##SLUG##", html.escape(slug))
        .replace("##ICON##", icon(app))
        .replace("##DEVELOPER##", html.escape(app.get("developer", "Developer")))
        .replace("##UPDATED##", html.escape(str(app.get("updated", ""))))
        .replace("##DOWNLOAD##", html.escape(app.get("download", "index.html")))
        .replace("##SIZE##", html.escape(str(app.get("size", "-"))))
        .replace("##ANDROID##", html.escape(str(app.get("android", "-"))))
        .replace("##PACKAGE##", html.escape(str(app.get("package", "-"))))
        .replace("##CATEGORY##", html.escape(str(app.get("category", "Apps"))))
        .replace("##DESCRIPTION##", html.escape(app.get("description", "")))
        .replace("##FEATURES##", feats)
        .replace("#DOMAIN#", domain))
    with open(os.path.join(ROOT, "detail", slug + ".html"), "w", encoding="utf-8") as f:
        f.write(page)
    print("generated detail/" + slug + ".html")

    # clean share URL: /app/<slug>.html → redirect to detail page
    rpage = redirect_tpl.replace("##NAME##", html.escape(app["name"])).replace("##SLUG##", html.escape(slug)).replace("#DOMAIN#", domain)
    with open(os.path.join(ROOT, "app", slug + ".html"), "w", encoding="utf-8") as f:
        f.write(rpage)
    print("generated app/" + slug + ".html")

# sitemap.xml
with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n')
    f.write('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for pg in ["", "about.html", "contact.html", "privacy.html", "detail.html"]:
        f.write(f"<url><loc>{domain}/{pg}</loc></url>\n")
    for app in apps:
        f.write(f'<url><loc>{domain}/detail.html?slug={app["slug"]}</loc></url>\n')
        f.write(f'<url><loc>{domain}/app/{app["slug"]}.html</loc></url>\n')
    f.write('</urlset>\n')
print("generated sitemap.xml")

with open(os.path.join(ROOT, "robots.txt"), "w", encoding="utf-8") as f:
    f.write("User-agent: *\nAllow: /\n\nSitemap: " + domain + "/sitemap.xml\n")
print("generated robots.txt")
