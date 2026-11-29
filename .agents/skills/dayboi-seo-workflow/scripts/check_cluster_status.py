#!/usr/bin/env python3
"""Inspect cluster status in Ke_Hoach_Viet_Bai_SEO.md against dayboi-web codebase."""

import argparse
import json
import os
import re
import sys
import unicodedata

# Force UTF-8 output on Windows consoles
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
PLAN_PATH = os.path.join(ROOT, "Bộ từ khóa dạy bơi", "Ke_Hoach_Viet_Bai_SEO.md")
ROUTES_PATH = os.path.join(ROOT, "dayboi-web", "src", "data", "venues", "routes.json")
BLOG_POSTS_PATH = os.path.join(ROOT, "dayboi-web", "src", "data", "blogPosts.js")
LOC_AREAS_PATH = os.path.join(ROOT, "dayboi-web", "src", "data", "locationAreas.js")
LOC_HCM_PATH = os.path.join(ROOT, "dayboi-web", "src", "data", "locationResearchHcm.js")
PAGES_DIR = os.path.join(ROOT, "dayboi-web", "src", "pages")


def norm(text: str) -> str:
    text = unicodedata.normalize("NFD", text)
    text = "".join(ch for ch in text if unicodedata.category(ch) != "Mn")
    return text.replace("đ", "d").replace("Đ", "d").lower()


def parse_clusters():
    with open(PLAN_PATH, encoding="utf-8") as f:
        lines = f.readlines()

    clusters = []
    current_tier = "Unknown"
    for line in lines:
        s = line.strip()
        if s.startswith("## 2. Tier 1"):
            current_tier = "Tier 1"
        elif s.startswith("## 3. Tier 2"):
            current_tier = "Tier 2"
        elif s.startswith("## 4. Tier 3"):
            current_tier = "Tier 3"
        elif s.startswith("## 5. Tier 4"):
            current_tier = "Tier 4"

        if not s.startswith("|"):
            continue
        m = re.search(r"`(NEW-[A-Z0-9-]+)`", s)
        if not m:
            continue
        code = m.group(1)
        cols = [c.strip() for c in s.strip("|").split("|")]
        if current_tier in ("Tier 1", "Tier 2", "Tier 3") and len(cols) >= 8:
            clusters.append({
                "tier": current_tier,
                "code": code,
                "title": cols[2],
                "primary_kw": cols[3].replace("**", ""),
                "secondary_kws": cols[4],
                "vol": int(cols[5]) if cols[5].isdigit() else 0,
                "url": cols[6].strip("` "),
                "pillars": cols[7],
                "done": "✅" in s,
                "skipped": ("⏸️" in s or "⏭️" in s),
            })
        elif current_tier == "Tier 4" and len(cols) >= 4:
            clusters.append({
                "tier": current_tier,
                "code": code,
                "title": cols[1],
                "primary_kw": cols[2].split(",")[0].strip(),
                "secondary_kws": cols[2],
                "vol": 0,
                "url": cols[3].strip("` "),
                "pillars": "/lop-hoc-boi/ & /huong-dan-hoc-boi/",
                "done": "✅" in s,
                "skipped": ("⏸️" in s or "⏭️" in s),
            })
    return clusters


def load_codebase_index():
    with open(ROUTES_PATH, encoding="utf-8") as f:
        routes = json.load(f)
    with open(BLOG_POSTS_PATH, encoding="utf-8") as f:
        blog_text = f.read()
    with open(LOC_AREAS_PATH, encoding="utf-8") as f:
        areas_text = f.read()
    with open(LOC_HCM_PATH, encoding="utf-8") as f:
        hcm_text = f.read()

    blog_slugs = set(re.findall(r"slug:\s*'([^']+)'", blog_text))
    page_files = {
        f[:-6] for f in os.listdir(PAGES_DIR) if f.endswith(".astro") and not f.startswith("[")
    }
    hcm_profiles = set(re.findall(r"^\s*'([a-z0-9-]+)':\s*\{", areas_text, re.M))
    hcm_research_ids = set(re.findall(r"id:\s*'([a-z0-9-]+)'", hcm_text))
    return routes, blog_slugs, page_files, hcm_profiles, hcm_research_ids


def detect_track_and_status(cluster, index):
    routes, blog_slugs, page_files, hcm_profiles, hcm_research_ids = index
    code = cluster["code"]
    url_slug = cluster["url"].strip("/")

    notes = []
    done = cluster["done"]

    if url_slug in blog_slugs or url_slug in page_files:
        done = True
        notes.append(f"Slug '{url_slug}' da ton tai trong blogPosts.js hoac src/pages/")

    if code.startswith("NEW-POOL-"):
        kw_n = norm(re.sub(r"\(\d+\)", "", cluster["primary_kw"]))
        stop = {
            "hoc", "boi", "o", "tai", "be", "ho", "truong", "dai", "vien", "gi",
            "gia", "ve", "lich", "co", "tot", "khong", "duong", "quan", "thanh",
            "pho", "ha", "noi", "tphcm", "hcm", "trung", "tam", "clb", "cong",
            "vien", "nuoc", "thpt", "thcs", "tieu", "tinh", "tap", "ren", "nhanh",
            "nhat", "quoc", "nha", "thi", "dau", "van", "hoa", "cua", "khu", "vuc", "b",
        }
        words = [w for w in re.findall(r"[a-z0-9]+", kw_n) if w not in stop]
        matches = []
        for rk, rv in routes.items():
            rk_n = norm(rk)
            if (len(words) >= 2 and all(w in rk_n for w in words)) or (
                len(words) == 1 and len(words[0]) >= 4 and words[0] in rk_n
            ):
                matches.append(rv.get("detailHref"))
        if matches:
            track = "Track A1 (Nang cap ho so & canonical da co trong routes.json)"
            notes.append("Trung route hien co: " + ", ".join(matches[:3]))
        else:
            track = "Track A2 (Nghien cuu moi + Spoke .astro + routes/blogPosts)"
    elif code.startswith("NEW-HCM-") or code.startswith("NEW-BD-"):
        track = "Track B (pSEO danh ba Quan/Khu vuc qua [location]/[area].astro)"
        area_slug = url_slug.split("/")[-1]
        if area_slug in hcm_profiles:
            done = True
            notes.append(f"Da co trong hcmAreaProfiles: '{area_slug}'")
        elif area_slug in hcm_research_ids:
            notes.append(f"Co du lieu so bo trong locationResearchHcm.js ('{area_slug}'), chua mo profile o locationAreas.js")
        else:
            notes.append(f"Chua co '{area_slug}' trong locationAreas.js va locationResearchHcm.js")
    elif code.startswith("NEW-LOC-"):
        track = "Track C (Pillar/Landing doi tuong theo TP & tinh le)"
    else:
        track = "Track D (Chuyen de / Lo trinh / FAQ)"

    return track, done, notes


def main():
    parser = argparse.ArgumentParser(description="Check dayboi.vip SEO cluster status.")
    parser.add_argument("target", nargs="?", help="Cluster code (e.g. NEW-POOL-KTQS), --next, or --summary")
    parser.add_argument("--next", action="store_true", help="Pick next highest-priority pending cluster")
    parser.add_argument("--summary", action="store_true", help="Show summary counts by tier and status")
    parser.add_argument("--tier", help="Filter by tier: 1, 2, 3, or 4")
    parser.add_argument("--include-tier4", action="store_true", help="Include Tier 4 (vol=0) in --next loop")
    args = parser.parse_args()

    clusters = parse_clusters()
    index = load_codebase_index()

    if args.summary or (not args.target and not args.next):
        by_tier = {}
        for c in clusters:
            _, done, _ = detect_track_and_status(c, index)
            t = c["tier"]
            by_tier.setdefault(t, {"total": 0, "done": 0, "skipped": 0, "pending": 0, "vol_pending": 0})
            by_tier[t]["total"] += 1
            if done:
                by_tier[t]["done"] += 1
            elif c.get("skipped"):
                by_tier[t]["skipped"] += 1
            else:
                by_tier[t]["pending"] += 1
                by_tier[t]["vol_pending"] += c["vol"]
        print("=== TONG QUAN TIEN DO 137 CUM BAI ===")
        for t in ("Tier 1", "Tier 2", "Tier 3", "Tier 4"):
            d = by_tier.get(t, {})
            print(
                f"{t}: {d.get('done',0)}/{d.get('total',0)} da xong | "
                f"Tam hoan: {d.get('skipped',0)} | Con {d.get('pending',0)} bai (Vol cho: {d.get('vol_pending',0)})"
            )
        return

    if args.next:
        tier_filter = f"Tier {args.tier}" if args.tier else None
        in_scope = [
            c for c in clusters
            if (not tier_filter or c["tier"] == tier_filter)
            and (args.include_tier4 or tier_filter == "Tier 4" or c["tier"] != "Tier 4")
        ]
        done_count = 0
        skipped_count = 0
        pending = []
        for c in in_scope:
            track, done, notes = detect_track_and_status(c, index)
            if done:
                done_count += 1
            elif c.get("skipped"):
                skipped_count += 1
            else:
                pending.append((c, track, notes))

        if pending:
            next_c, track, notes = pending[0]
            print(json.dumps({
                "status": "CONTINUE",
                "total_in_scope": len(in_scope),
                "done_count": done_count,
                "skipped_count": skipped_count,
                "remaining_count": len(pending),
                "next_cluster": next_c,
                "track": track,
                "codebase_notes": notes,
            }, ensure_ascii=False, indent=2))
            return

        print(json.dumps({
            "status": "DONE_ALL",
            "total_in_scope": len(in_scope),
            "done_count": done_count,
            "skipped_count": skipped_count,
            "remaining_count": 0,
            "message": "Da hoan thanh tat ca cum bai trong pham vi!",
        }, ensure_ascii=False, indent=2))
        return

    code_query = args.target.upper()
    for c in clusters:
        if c["code"] == code_query:
            track, done, notes = detect_track_and_status(c, index)
            print(json.dumps({
                "cluster": c,
                "track": track,
                "done": done,
                "codebase_notes": notes,
            }, ensure_ascii=False, indent=2))
            return

    print(f"Cluster '{args.target}' not found in Ke_Hoach_Viet_Bai_SEO.md", file=sys.stderr)
    sys.exit(1)


if __name__ == "__main__":
    main()
