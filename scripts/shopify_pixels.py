#!/usr/bin/env python3
"""List the ad and analytics pixels a Shopify store has installed.

Reads the JSON file written by cdp_read.mjs and pulls the web pixel list out of
the store's inline scripts. A pixel being installed shows the channel is set up
for measurement. It does not show ads are running there.

Usage: python3 shopify_pixels.py page.json
"""
import json
import re
import sys


def main():
    if len(sys.argv) != 2:
        print("Usage: python3 shopify_pixels.py page.json")
        sys.exit(2)
    data = json.load(open(sys.argv[1]))
    blob = data.get("inlineScripts", "")
    start = blob.find("webPixelsConfigList")
    if start < 0:
        print("No Shopify pixel list found. Either this is not a Shopify store or the list is loaded another way.")
        if data.get("shopify"):
            print("Shopify object:", json.dumps(data["shopify"])[:300])
        return
    segment = blob[start:start + 40000].replace('\\"', '"').replace("\\/", "/")
    end = segment.find('"isMerchantRequest"')
    if end > 0:
        segment = segment[:end]
    rows = []
    for match in re.finditer(r'\{"id":"([^"]+)"(.*?)(?=,\{"id":"|$)', segment, re.S):
        body = match.group(0)
        kind = re.search(r'"type":"(APP|CUSTOM)"', body)
        name = re.search(r'"name":"([^"]+)"', body)
        ids = sorted(set(re.findall(
            r'\b(?:G-[A-Z0-9]{6,12}|AW-\d{6,12}|GT-[A-Z0-9]{6,12}|GTM-[A-Z0-9]{5,10})\b', body)))
        keys = re.findall(
            r'"(pixel_id|pixelCode|pixel_type|accountID|projectId|pixelName|tagID|pixelId|shopId)":"([^"]{1,60})"', body)
        label = name.group(1) if name else ""
        detail = ", ".join(f"{k}={v}" for k, v in keys)
        if ids:
            detail = (detail + "; " if detail else "") + "google ids: " + ", ".join(ids)
        rows.append((match.group(1), kind.group(1) if kind else "?", label, detail))
        if match.group(1) == "shopify-custom-pixel":
            break  # Shopify's own entries close the list; what follows is other config
    if not rows:
        print("Found the pixel list but could not split it. Print the raw text and read it by eye:")
        print(segment[:3000])
        return
    print(f"{len(rows)} pixels in the store config:")
    for pid, kind, label, detail in rows:
        print(f"- {pid} [{kind}] {label} {detail}".rstrip())
    theme = (data.get("shopify") or {}).get("theme") or {}
    if theme:
        print(f"\nTheme: {theme.get('name')} (schema {theme.get('schema_name')} {theme.get('schema_version')})")
    print(f"Store handle: {(data.get('shopify') or {}).get('shop')}")


if __name__ == "__main__":
    main()
