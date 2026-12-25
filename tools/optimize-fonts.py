from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
PAGES_DIR = ROOT_DIR / "pages"

CSS_LINK = '<link rel="stylesheet" href="../css/style.min.css">'

FONT_LINKS = """<!-- Font Loading Optimization -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap">

    """
    
def optimize_fonts():
    updated = 0
    skipped = 0

    print("=== ZUBASTIK FONT OPTIMIZER ===")

    for file in sorted(PAGES_DIR.glob("*.html")):
        original = file.read_bytes()
        content = original.decode("utf-8")

        if CSS_LINK not in content:
            skipped += 1
            continue

        if "family=Plus+Jakarta+Sans" in content:
            print(f"[SKIP] {file.name}")
            skipped += 1
            continue

        if content.count(CSS_LINK) != 1:
            print(f"[SKIP] Ambiguous CSS link: {file.name}")
            skipped += 1
            continue

        links = FONT_LINKS

        if b"\r\n" in original:
            links = links.replace("\n", "\r\n")

        result = content.replace(
            CSS_LINK,
            links + CSS_LINK,
            1
        )

        temporary = file.with_suffix(".html.tmp")
        temporary.write_bytes(result.encode("utf-8"))
        temporary.replace(file)

        updated += 1
        print(f"[PASS] {file.name}")

    print("\n=== FONT OPTIMIZATION SUMMARY ===")
    print(f"Updated: {updated}")
    print(f"Skipped: {skipped}")
    
if __name__ == "__main__":
    optimize_fonts()