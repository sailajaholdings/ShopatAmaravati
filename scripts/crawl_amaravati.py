#!/usr/bin/env python3
"""
Amaravati & Andhra Pradesh Data Crawler for shopatamaravati.in
-------------------------------------------------------------
Crawls and verifies live metadata, page titles, summaries, and availability
across official Andhra Pradesh government portals, APCRDA/APRERA resources,
Amaravati heritage/Wikipedia archives, and real-estate reference sources.

Outputs: src/data/crawledMeta.json
"""

from __future__ import annotations

import json
import re
import ssl
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent.parent
OUT_FILE = ROOT_DIR / "src" / "data" / "crawledMeta.json"

HEADERS = {
    "User-Agent": "ShopAtAmaravati-ResearchBot/1.0 (+https://shopatamaravati.in)",
    "Accept": "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
}

PORTALS_TO_VERIFY = [
    {"id": "apcrda", "name": "APCRDA", "url": "https://crda.ap.gov.in/"},
    {"id": "apcrda-works", "name": "APCRDA Works Dashboard", "url": "https://works.apcrda.org/"},
    {"id": "aprera", "name": "AP RERA", "url": "https://rera.ap.gov.in/"},
    {"id": "apdpms", "name": "APDPMS", "url": "https://apdpms.ap.gov.in/"},
    {"id": "meebhoomi", "name": "Meebhoomi", "url": "https://meebhoomi.ap.gov.in/"},
    {"id": "igrs", "name": "IGRS AP Registration", "url": "https://registration.ap.gov.in/"},
    {"id": "singledesk", "name": "AP Single Desk / Industries", "url": "https://www.apindustries.gov.in/"},
    {"id": "appcb", "name": "AP Pollution Control Board", "url": "https://pcb.ap.gov.in/"},
    {"id": "apfire", "name": "AP Fire Services", "url": "https://fireservices.ap.gov.in/"},
    {"id": "grama", "name": "Grama / Ward Sachivalayam", "url": "https://gramawardsachivalayam.ap.gov.in/"},
    {"id": "apufidc", "name": "APUFIDC", "url": "https://apufidc.ap.gov.in/"},
    {"id": "eproc", "name": "AP e-Procurement", "url": "https://tender.apeprocurement.gov.in/"},
    {"id": "aptourism", "name": "AP Tourism", "url": "https://tourism.ap.gov.in/"},
    {"id": "asi", "name": "Archaeological Survey of India", "url": "https://asi.nic.in/"},
    {"id": "incredibleindia", "name": "Incredible India", "url": "https://www.incredibleindia.gov.in/"},
]

WIKI_TOPICS = [
    "Emblem_of_Andhra_Pradesh",
    "Amaravati_Stupa",
    "Amaravati,_Andhra_Pradesh",
    "Undavalli_Caves",
    "Kondapalli_Fort",
    "Araku_Valley",
    "Borra_Caves",
    "Gandikota",
    "Lepakshi",
    "Srisailam",
    "Tirupati",
    "Visakhapatnam",
    "Papikonda_National_Park",
]


class TitleDescParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.in_title = False
        self.title_parts: list[str] = []
        self.description = ""
        self.links: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = dict(attrs)
        if tag.lower() == "title":
            self.in_title = True
        elif tag.lower() == "meta":
            name = (attr_map.get("name") or attr_map.get("property") or "").lower()
            if name in ("description", "og:description") and not self.description:
                self.description = (attr_map.get("content") or "").strip()
        elif tag.lower() == "a":
            href = attr_map.get("href") or ""
            if href and len(self.links) < 40 and not href.startswith("#") and not href.startswith("javascript:"):
                self.links.append(href)

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "title":
            self.in_title = False

    def handle_data(self, data: str) -> None:
        if self.in_title:
            self.title_parts.append(data)

    @property
    def title(self) -> str:
        return re.sub(r"\s+", " ", "".join(self.title_parts)).strip()


def make_ssl_context() -> ssl.SSLContext:
    # Some regional govt portals present older/incomplete certificate chains;
    # try standard verification first, fall back to unverified only for read-only title check.
    return ssl.create_default_context()


def fetch_url(url: str, timeout: int = 10) -> dict[str, Any]:
    req = urllib.request.Request(url, headers=HEADERS)
    for verify in (True, False):
        ctx = ssl.create_default_context() if verify else ssl._create_unverified_context()
        try:
            with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
                raw = resp.read(250_000)
                text = raw.decode("utf-8", errors="ignore")
                parser = TitleDescParser()
                parser.feed(text)
                return {
                    "status": resp.status,
                    "finalUrl": resp.geturl(),
                    "title": parser.title[:160],
                    "description": parser.description[:280],
                    "sampleLinksCount": len(parser.links),
                    "reachable": True,
                    "tlsVerified": verify,
                }
        except ssl.SSLError:
            if verify:
                continue
            return {"status": None, "reachable": False, "error": "SSL error"}
        except urllib.error.HTTPError as err:
            return {"status": err.code, "reachable": err.code < 500, "error": f"HTTP {err.code}"}
        except urllib.error.URLError as err:
            if verify and isinstance(err.reason, ssl.SSLError):
                continue
            return {"status": None, "reachable": False, "error": str(err.reason)[:140]}
        except Exception as exc:  # noqa: BLE001
            return {"status": None, "reachable": False, "error": str(exc)[:140]}
    return {"status": None, "reachable": False, "error": "Unknown error"}


def fetch_wikipedia_summary(slug: str, timeout: int = 10) -> dict[str, Any]:
    encoded = urllib.parse.quote(slug, safe="_,-()")
    url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{encoded}"
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            payload = json.loads(resp.read().decode("utf-8"))
            return {
                "slug": slug,
                "title": payload.get("title", ""),
                "description": payload.get("description", ""),
                "extract": payload.get("extract", ""),
                "url": payload.get("content_urls", {}).get("desktop", {}).get("page", ""),
                "thumbnail": payload.get("thumbnail", {}).get("source", ""),
                "coordinates": payload.get("coordinates"),
            }
    except Exception as exc:  # noqa: BLE001
        return {"slug": slug, "error": str(exc)[:140]}


def main() -> None:
    portal_results = []
    for item in PORTALS_TO_VERIFY:
        res = fetch_url(item["url"])
        portal_results.append({**item, **res})
        print(f"[portal] {item['id']:16s} -> {res.get('status')} | {res.get('title', res.get('error', ''))[:60]}")

    wiki_results = {}
    for topic in WIKI_TOPICS:
        info = fetch_wikipedia_summary(topic)
        wiki_results[topic] = info
        print(f"[wiki]   {topic:28s} -> {'OK' if 'extract' in info else info.get('error')}")

    output = {
        "crawledAt": datetime.now(timezone.utc).isoformat(),
        "portalsChecked": len(portal_results),
        "portals": portal_results,
        "heritageWiki": wiki_results,
    }
    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(json.dumps(output, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Saved crawl output to {OUT_FILE}")


if __name__ == "__main__":
    main()
