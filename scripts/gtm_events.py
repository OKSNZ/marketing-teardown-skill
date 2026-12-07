#!/usr/bin/env python3
"""Read a public Google Tag Manager container and report what the site measures.

The container file is public for any site that uses GTM. This prints the
measurement IDs, the GA4 event names, the lookup tables (which often reveal
country roll-outs and named retailers) and any ad vendors mentioned.

Usage: python3 gtm_events.py GTM-XXXXXXX
       python3 gtm_events.py path/to/gtm.js
"""
import collections
import os
import re
import sys
import urllib.request

VENDORS = [
    "facebook", "fbq", "tiktok", "ttq", "pinterest", "pintrk", "snap", "reddit", "linkedin",
    "bing", "uet", "clarity", "hotjar", "criteo", "awin", "impact", "partnerize", "rakuten",
    "klaviyo", "attentive", "postscript", "triplewhale", "northbeam", "taboola", "outbrain",
    "doubleclick", "adsrvr", "stackadapt", "spotify", "amazon-adsystem", "optimizely", "vwo",
]


def load(arg):
    if os.path.exists(arg):
        return open(arg, errors="ignore").read()
    if not re.fullmatch(r"GTM-[A-Z0-9]{4,12}", arg):
        print("Give a container id such as GTM-ABC1234, or a path to a saved gtm.js file.")
        sys.exit(2)
    req = urllib.request.Request(
        f"https://www.googletagmanager.com/gtm.js?id={arg}", headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(2)
    g = load(sys.argv[1])
    print(f"Container size: {len(g):,} characters")

    if not re.search(r'"function":"__', g):
        print("\nThis container has no tags in it. The id is probably wrong or the container is empty.")
        return

    ids = sorted(set(re.findall(r"\b(?:G-[A-Z0-9]{6,12}|AW-\d{6,12}|DC-\d{5,10}|UA-\d+-\d+)\b", g)))
    print("\nMeasurement and ad ids:", ", ".join(ids) or "none found")

    events = sorted(set(re.findall(r'"vtp_eventName":"([^"]{2,60})"', g)))
    print(f"\nGA4 event names ({len(events)}):")
    for e in events:
        print(" -", e)

    pairs = re.findall(r'\["map","key","([^"]{1,120})","value","([^"]{1,120})"\]', g)
    if pairs:
        print(f"\nLookup table rows ({len(pairs)}). Look for country domains and retailer names:")
        for k, v in pairs:
            print(f" - {k}  ->  {v}")

    tags = collections.Counter(re.findall(r'"function":"(__[a-z0-9_]+)"', g))
    print("\nTag and variable types:", ", ".join(f"{k} x{v}" for k, v in tags.most_common(15)))

    seen = [(v, len(re.findall(v, g, re.I))) for v in VENDORS]
    seen = [f"{v} ({n})" for v, n in seen if n]
    print("\nVendor words mentioned:", ", ".join(seen) or "none")
    print("\nA vendor word can appear in a link-click rule, so open the context before calling it a pixel.")


if __name__ == "__main__":
    main()
