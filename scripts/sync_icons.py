#!/usr/bin/env python3
"""Download matching Black Myth: Wukong item icons from the Fandom MediaWiki API.

The script runs in GitHub Actions (where outbound network access is available),
matches catalog names to Category:Icon_Images, and writes assets/ + manifest.json.
"""
import json, os, re, sys, time, unicodedata
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

API = "https://blackmythwukong.fandom.com/api.php"
ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "app.js"
ASSETS = ROOT / "assets"
MANIFEST = ASSETS / "manifest.json"
UA = "DestinedOneTracker/1.0 (GitHub Actions; item icon sync)"

def norm(s):
    s = unicodedata.normalize("NFKD", s).casefold()
    return re.sub(r"[^a-z0-9]+", "", s)

def api(params):
    url = API + "?" + urlencode({"format":"json", **params})
    req = Request(url, headers={"User-Agent": UA})
    with urlopen(req, timeout=30) as r:
        return json.load(r)

def catalog_names():
    source = APP.read_text(encoding="utf-8")
    names = set()
    # Catalog entries are newline-delimited rows inside add(..., `...`) blocks.
    for block in re.findall(r'`([\s\S]*?)`', source):
        for line in block.splitlines():
            if "|" in line:
                name = line.split("|", 1)[0].strip()
                if name and not name.startswith("//"):
                    names.add(name)
    return sorted(names)

def category_files():
    # Search the complete wiki file index, not only Category:Icon_Images.
    # Many item icons are uploaded but are not assigned to the curated icon category.
    titles, cont = [], {}
    while True:
        data = api({"action":"query","list":"allimages","aiprop":"name","ailimit":"500", **cont})
        titles.extend("File:" + x["name"] for x in data.get("query",{}).get("allimages",[]))
        cont = data.get("continue", {})
        if not cont:
            break
    return titles

def image_info(titles):
    result = {}
    for start in range(0, len(titles), 40):
        batch = titles[start:start+40]
        data = api({"action":"query","titles":"|".join(batch),"prop":"imageinfo","iiprop":"url"})
        for page in data.get("query",{}).get("pages",{}).values():
            infos = page.get("imageinfo") or []
            if infos:
                result[page["title"]] = infos[0]["url"]
    return result


def spirit_names():
    source = APP.read_text(encoding="utf-8")
    match = re.search(r'add\("Духи"[^\n]*\x60([\s\S]*?)\x60\);', source)
    if not match:
        return []
    return [line.split("|", 1)[0].strip() for line in match.group(1).splitlines()
            if "|" in line and line.split("|", 1)[0].strip()]

def download_spirit_icons(manifest):
    # Endgamer uses a consistent set of transparent, in-game spirit renders.
    # Replace the mixed Fandom thumbnails with one uniform visual style.
    downloaded = 0
    failed = []
    for name in spirit_names():
        slug_source = name.casefold().replace("’", "").replace("'", "")
        slug = re.sub(r"[^a-z0-9]+", "-", slug_source).strip("-")
        url = f"https://endgamer.app/icons/spirits/{slug}-spirit.webp"
        safe = re.sub(r"[^a-z0-9-]+", "-", norm(name)).strip("-") or "spirit"
        rel = f"assets/spirit-{safe}.webp"
        target = ROOT / rel
        try:
            req = Request(url, headers={"User-Agent": UA, "Referer": "https://endgamer.app/wukong/spirits/"})
            with urlopen(req, timeout=45) as response:
                payload = response.read()
            if len(payload) < 100 or payload[:4] != b"RIFF" or payload[8:12] != b"WEBP":
                raise ValueError("response is not a valid WebP image")
            target.write_bytes(payload)
            manifest[name] = rel
            downloaded += 1
        except Exception as exc:
            failed.append(f"{name}: {exc}")
    print(f"Uniform spirit renders: {downloaded}/{len(spirit_names())}; failed: {', '.join(failed) if failed else 'none'}")
    return downloaded


def download_special_icons(manifest):
    # Use matching transparent inventory renders for Jingubang and Snow Fox Brush.
    icons = {
        "Jingubang": ("https://endgamer.app/icons/weapons/jingubang.webp", "assets/jingubang-uniform.webp"),
        "Ruyi Jingu Bang": ("https://endgamer.app/icons/weapons/jingubang.webp", "assets/jingubang-uniform.webp"),
        "Snow Fox Brush": ("https://endgamer.app/icons/curios/snow-fox-brush.webp", "assets/snow-fox-brush.webp"),
    }
    for name, (url, rel) in icons.items():
        target = ROOT / rel
        req = Request(url, headers={"User-Agent": UA, "Referer": "https://endgamer.app/wukong/"})
        with urlopen(req, timeout=45) as response:
            payload = response.read()
        if len(payload) < 100 or payload[:4] != b"RIFF" or payload[8:12] != b"WEBP":
            raise ValueError(f"Invalid WebP icon for {name}")
        target.write_bytes(payload)
        manifest[name] = rel

def main():
    names = catalog_names()
    titles = category_files()
    info = image_info(titles)
    # Prefer exact item icon filename; spirit assets are usually named "<item> Spirit.png".
    by_norm = {}
    for title, url in info.items():
        filename = title.split(":",1)[-1]
        stem = re.sub(r"\.[^.]+$", "", filename)
        by_norm.setdefault(norm(stem), []).append((filename, url))
    ASSETS.mkdir(exist_ok=True)
    manifest = {}
    downloaded = 0
    for name in names:
        aliases = {
            "Aged Ginseng Seed": "Aged Ginseng",
            "Celestial Pear Seed": "Celestial Pear",
            "Centipede Greaves of Transcendence": "Centipede Gaiters of Transcendence",
            "Fire Bellflower Seed": "Fire Bellflower",
            "Fire Date Seed": "Fire Date",
            "Freed Mind": "Free Mind",
            "Gentian Seed": "Gentian",
            "Golden Lotus Seed": "Golden Lotus",
            "Jade Lotus Seed": "Jade Lotus",
            "Keenness of Tiger": "Keeness of Tiger",
            "Licorice Seed": "Licorice",
            "Millennium Ginseng Seed": "Millennium Ginseng",
            "Monkey-Head Fungus Seed": "Monkey-Head Fungus",
            "Nine-Capped Lingzhi Seed": "Nine-Capped Lingzhi",
            "Purple Lingzhi Seed": "Purple Lingzhi",
            "Snake-Head Mushroom Seed": "Snake-Head Mushroom",
            "Tree Pearl Seed": "Tree Pearl",
            "Pilgrim Wristwraps": "Pilgrim's Wristwraps",
            "Wind Chimes": "Wind Chime",
            "Snow Fox Brush (item)": "Snow Fox Brush",
            "Dian-Cui Loong-Soaring Bracers (Original)": "Dian-Cui Loong-Soaring Bracers",
            "Gold Suozi Armor (Original)": "Gold Suozi Armor",
            "Golden Feng-Tail Crown (Original)": "Golden Feng-Tail Crown",
            "Lotus Silk Cloudtreaders (Original)": "Lotus Silk Cloudtreaders",
        }
        candidates = [aliases.get(name, name)]
        if name.endswith(" Spirit"):
            candidates.append(name[:-7])
        else:
            candidates.append(name + " Spirit")
        match = None
        for candidate in candidates:
            choices = by_norm.get(norm(candidate), [])
            if choices:
                # Prefer PNG, then the shortest filename.
                match = sorted(choices, key=lambda x: (not x[0].lower().endswith(".png"), len(x[0])))[0]
                break
        if not match:
            continue
        filename, url = match
        safe = re.sub(r"[^a-z0-9-]+", "-", norm(name)).strip("-") or "item"
        ext = Path(filename).suffix.lower() or ".png"
        rel = f"assets/{safe}{ext}"
        target = ROOT / rel
        if not target.exists():
            try:
                req = Request(url, headers={"User-Agent": UA})
                with urlopen(req, timeout=45) as response:
                    payload = response.read()
                if len(payload) < 100:
                    continue
                target.write_bytes(payload)
                downloaded += 1
            except Exception as exc:
                print(f"Download failed: {filename}: {exc}", file=sys.stderr)
                continue
        manifest[name] = rel
    spirit_downloaded = download_spirit_icons(manifest)
    download_special_icons(manifest)
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Catalog names: {len(names)}; wiki image files checked: {len(titles)}; mapped: {len(manifest)}; downloaded this run: {downloaded}; uniform spirit images: {spirit_downloaded}")
    print("Unmatched catalog names: " + ", ".join(name for name in names if name not in manifest))
    if not manifest:
        raise SystemExit("No matching icons were downloaded; refusing to publish an empty manifest.")

if __name__ == "__main__":
    main()
