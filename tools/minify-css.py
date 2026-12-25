from pathlib import Path
import rcssmin
import tinycss2

ROOT_DIR = Path(__file__).resolve().parent.parent

CSS_DIR = ROOT_DIR / "css"

CSS_FILE = CSS_DIR / "style.css"

MINIFIED_FILE = CSS_DIR / "style.min.css"

# ========================================
# 01 — CSS MINIFIER
# ========================================

def minify_css():

    if not CSS_FILE.is_file():
        raise FileNotFoundError(CSS_FILE)

    original = CSS_FILE.read_text(
        encoding="utf-8"
    )

    minified = rcssmin.cssmin(
        original,
        keep_bang_comments=True
    )

    if not minified.strip():
        raise RuntimeError("Minified CSS is empty")

    MINIFIED_FILE.write_bytes(
        minified.encode("utf-8")
    )

    print("=== ZUBASTIK CSS MINIFIER ===")
    print(f"Source: {CSS_FILE.name}")
    print(f"Output: {MINIFIED_FILE.name}")
    print(f"Original lines: {len(original.splitlines())}")
    print(f"Minified lines: {len(minified.splitlines())}")
    print("Original modified: NO")
    print("RESULT: PASS")

    return minified

# ========================================
# 02 — SIZE COMPARISON
# ========================================

def compare_sizes():

    original_size = CSS_FILE.stat().st_size
    minified_size = MINIFIED_FILE.stat().st_size

    saved = original_size - minified_size

    reduction = (
        saved / original_size
    ) * 100

    print("\n=== ZUBASTIK SIZE COMPARISON ===")

    print(f"Original: {original_size / 1024:.2f} KiB")
    print(f"Minified: {minified_size / 1024:.2f} KiB")

    print(f"Saved: {saved / 1024:.2f} KiB")
    print(f"Saved bytes: {saved}")
    print(f"Reduction: {reduction:.2f}%")

    print(
        "RESULT: PASS"
        if saved > 0
        else "RESULT: FAIL"
    )
    
# ========================================
# 03 — SYNTAX VALIDATION
# ========================================

def inspect_css(rules):

    structure = []

    for rule in rules:

        if rule.type == "error":
            raise ValueError(rule.message)

        if rule.type == "qualified-rule":

            declarations = tinycss2.parse_declaration_list(
                rule.content,
                skip_comments=True,
                skip_whitespace=True
            )

            if any(
                item.type == "error"
                for item in declarations
            ):
                raise ValueError(
                    "Declaration parsing error"
                )

            structure.append((
                "style",
                tuple(
                    (item.name, item.important)
                    for item in declarations
                    if item.type == "declaration"
                )
            ))

        elif rule.type == "at-rule":

            nested = None

            if (
                rule.content is not None
                and rule.lower_at_keyword in {
                    "media", "supports",
                    "container", "layer",
                    "scope", "keyframes",
                    "-webkit-keyframes",
                    "starting-style"
                }
            ):
                nested = inspect_css(
                    tinycss2.parse_rule_list(
                        rule.content,
                        skip_comments=True,
                        skip_whitespace=True
                    )
                )

            structure.append((
                rule.lower_at_keyword,
                nested
            ))

    return structure


def validate_css():

    original = CSS_FILE.read_text(encoding="utf-8")
    minified = MINIFIED_FILE.read_text(encoding="utf-8")

    original_rules = tinycss2.parse_stylesheet(
        original,
        skip_comments=True,
        skip_whitespace=True
    )

    minified_rules = tinycss2.parse_stylesheet(
        minified,
        skip_comments=True,
        skip_whitespace=True
    )

    original_structure = inspect_css(original_rules)
    minified_structure = inspect_css(minified_rules)

    identical = original_structure == minified_structure

    print("\n=== ZUBASTIK SYNTAX VALIDATION ===")

    print(f"Original nodes: {len(original_rules)}")
    print(f"Minified nodes: {len(minified_rules)}")
    print("Parse errors: 0")
    print(f"Structure preserved: {identical}")

    if not identical:
        raise RuntimeError("CSS structure mismatch")

    print("RESULT: PASS")

# ========================================
# INITIALIZATION
# ========================================

if __name__ == "__main__":

    minify_css()
    compare_sizes()
    validate_css()