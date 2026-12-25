from pathlib import Path
from collections import defaultdict
import tinycss2
import shutil
import hashlib
from datetime import datetime


# ========================================
# ZUBASTIK CSS CLEANUP ENGINE 1.0
# ========================================

ROOT_DIR = Path(__file__).resolve().parent.parent

CSS_DIR = ROOT_DIR / "css"

CSS_FILE = CSS_DIR / "style.css"

# ========================================
# 01 — CSS SCANNER
# ========================================

def scan_css():

    if not CSS_FILE.is_file():
        raise FileNotFoundError(CSS_FILE)

    content = CSS_FILE.read_text(encoding="utf-8")

    rules = tinycss2.parse_stylesheet(
        content,
        skip_comments=True,
        skip_whitespace=True
    )

    errors = [
        rule for rule in rules
        if rule.type == "error"
    ]

    qualified_rules = [
        rule for rule in rules
        if rule.type == "qualified-rule"
    ]

    at_rules = [
        rule for rule in rules
        if rule.type == "at-rule"
    ]

    print("=== ZUBASTIK CSS SCANNER ===")

    print(f"File: {CSS_FILE.name}")
    print(f"Lines: {len(content.splitlines())}")
    print(f"Size: {CSS_FILE.stat().st_size / 1024:.2f} KiB")
    print(f"Top-level nodes: {len(rules)}")
    print(f"Style rules: {len(qualified_rules)}")
    print(f"At-rules: {len(at_rules)}")
    print(f"Parse errors: {len(errors)}")

    for error in errors:
        print(
            f"[ERROR] Line {error.source_line}: "
            f"{error.message}"
        )

    print(
        "RESULT: FAIL" if errors
        else "RESULT: PASS"
    )

    return rules

# ========================================
# 02 — CONTEXT ANALYZER
# ========================================

GROUP_RULES = {
    "media",
    "supports",
    "container",
    "layer",
    "scope",
    "starting-style"
}


def analyze_context(rules, context=()):

    collected = []

    for rule in rules:

        if rule.type == "qualified-rule":

            selector = tinycss2.serialize(
                rule.prelude
            ).strip()

            collected.append({
                "selector": selector,
                "context": context,
                "line": rule.source_line,
                "rule": rule
            })

        elif (
            rule.type == "at-rule"
            and rule.content is not None
            and rule.lower_at_keyword in GROUP_RULES
        ):

            condition = tinycss2.serialize(
                rule.prelude
            ).strip()

            current_context = (
                f"@{rule.lower_at_keyword} {condition}"
            ).strip()

            nested_rules = tinycss2.parse_rule_list(
                rule.content,
                skip_comments=True,
                skip_whitespace=True
            )

            collected.extend(
                analyze_context(
                    nested_rules,
                    context + (current_context,)
                )
            )

        elif rule.type == "error":

            raise ValueError(
                f"CSS error at line {rule.source_line}: "
                f"{rule.message}"
            )

    return collected

# ========================================
# 03 — DUPLICATE DETECTOR
# ========================================

def detect_duplicates(collected):

    selector_groups = defaultdict(list)
    exact_groups = defaultdict(list)

    for item in collected:

        selector = item["selector"]
        context = item["context"]

        content = tinycss2.serialize(
            item["rule"].content
        ).strip()

        selector_key = (
            context,
            selector
        )

        exact_key = (
            context,
            selector,
            content
        )

        selector_groups[selector_key].append(item)
        exact_groups[exact_key].append(item)

    repeated_selectors = [
        group
        for group in selector_groups.values()
        if len(group) > 1
    ]

    exact_duplicates = [
        group
        for group in exact_groups.values()
        if len(group) > 1
    ]

    print("\n=== ZUBASTIK DUPLICATE DETECTOR ===")

    print(
        f"Repeated selector groups: "
        f"{len(repeated_selectors)}"
    )

    print(
        f"Exact duplicate groups: "
        f"{len(exact_duplicates)}"
    )

    print("\n--- EXACT DUPLICATE CANDIDATES ---")

    for group in exact_duplicates:

        selector = group[0]["selector"]

        context = " > ".join(
            group[0]["context"]
        ) or "GLOBAL"

        lines = [
            item["line"]
            for item in group
        ]

        print(
            f"[DUPLICATE] {selector} | "
            f"{context} | Lines: {lines}"
        )

    print("\n--- REPEATED SELECTORS ---")

    for group in repeated_selectors:

        selector = group[0]["selector"]

        context = " > ".join(
            group[0]["context"]
        ) or "GLOBAL"

        lines = [
            item["line"]
            for item in group
        ]

        print(
            f"[REVIEW] {selector} | "
            f"{context} | Lines: {lines}"
        )

    print("\nRESULT: PASS")

    return exact_duplicates, repeated_selectors

# ========================================
# 04 — CASCADE SAFETY ENGINE
# ========================================

def analyze_safety(exact_duplicates):

    approved = []
    manual_review = []

    for group in exact_duplicates:

        # Keep the last occurrence.
        ordered = sorted(
            group,
            key=lambda item: item["line"]
        )

        keeper = ordered[-1]

        for candidate in ordered[:-1]:

            reason = None

            if candidate["context"]:
                reason = "Nested context"

            declarations = tinycss2.parse_declaration_list(
                candidate["rule"].content,
                skip_comments=True,
                skip_whitespace=True
            )

            if not declarations or any(
                item.type != "declaration"
                for item in declarations
            ):
                reason = "Unsupported rule content"

            if any(
                item.type == "declaration"
                and item.name.startswith("--")
                for item in declarations
            ):
                reason = "Custom properties"

            result = {
                "remove": candidate,
                "keep": keeper,
                "reason": reason
            }

            if reason:
                manual_review.append(result)
            else:
                approved.append(result)

    print("\n=== ZUBASTIK CASCADE SAFETY ===")

    for item in approved:

        print(
            f"[CANDIDATE] "
            f"{item['remove']['selector']} | "
            f"Remove: {item['remove']['line']} | "
            f"Keep: {item['keep']['line']}"
        )

    for item in manual_review:

        print(
            f"[MANUAL REVIEW] "
            f"Line {item['remove']['line']} | "
            f"{item['reason']}"
        )

    print(f"\nAutomatic candidates: {len(approved)}")
    print(f"Manual review: {len(manual_review)}")
    print("Files modified: 0")
    print("RESULT: PASS")

    return approved, manual_review

# ========================================
# 05 — PREVIEW GENERATOR
# ========================================

def generate_preview(approved):

    root = Path(__file__).resolve().parent.parent

    source = root / "css" / "style.css"
    preview = root / "tools" / "style-preview.css"

    original = source.read_text(encoding="utf-8")

    nodes = tinycss2.parse_stylesheet(
        original,
        skip_comments=False,
        skip_whitespace=False
    )

    remove_lines = {
        item["remove"]["line"]
        for item in approved
    }

    cleaned = []
    removed = 0

    for node in nodes:

        if (
            node.type == "qualified-rule"
            and node.source_line in remove_lines
        ):
            removed += 1
            continue

        cleaned.append(node)

    if removed != len(approved):
        raise RuntimeError(
            "Unexpected removal count"
        )

    result = tinycss2.serialize(cleaned)

    before = len(original.encode("utf-8"))
    after = len(result.encode("utf-8"))

    preview.write_text(
        result,
        encoding="utf-8"
    )

    print("\n=== ZUBASTIK CSS PREVIEW ===")
    print(f"Rules removed: {removed}")
    print(f"Original: {before / 1024:.2f} KiB")
    print(f"Preview: {after / 1024:.2f} KiB")
    print(f"Saved: {before - after} bytes")
    print(f"Preview file: {preview.name}")
    print("Original modified: NO")
    print("RESULT: PASS")
    
# ========================================
# 06 — BACKUP & EXPORT
# ========================================

def export_css():

    source = CSS_FILE

    preview = ROOT_DIR / "tools" / "style-preview.css"

    if not preview.is_file():
        raise FileNotFoundError(preview)

    original_bytes = source.read_bytes()
    preview_bytes = preview.read_bytes()

    if original_bytes == preview_bytes:
        print("No changes required.")
        return

    print("\n=== ZUBASTIK CSS EXPORT ===")

    print(f"Original: {len(original_bytes)} bytes")
    print(f"Optimized: {len(preview_bytes)} bytes")

    confirmation = input(
        "Apply optimized CSS? Type YES: "
    )

    if confirmation != "YES":
        print("Export cancelled.")
        return

    if source.read_bytes() != original_bytes:
        raise RuntimeError(
            "Original CSS changed during confirmation."
        )

    if preview.read_bytes() != preview_bytes:
        raise RuntimeError(
            "Preview CSS changed during confirmation."
        )

    backup_dir = ROOT_DIR / "tools" / "css-backups"

    backup_dir.mkdir(exist_ok=True)

    timestamp = datetime.now().strftime(
        "%Y%m%d-%H%M%S-%f"
    )

    backup = backup_dir / f"style-{timestamp}.css"

    with backup.open("xb") as file:
        file.write(original_bytes)

    if hashlib.sha256(backup.read_bytes()).digest() != (
        hashlib.sha256(original_bytes).digest()
    ):
        raise RuntimeError("Backup verification failed.")

    temporary = source.with_suffix(".css.tmp")

    with temporary.open("xb") as file:
        file.write(preview_bytes)

    temporary.replace(source)

    print(f"Backup: {backup.name}")
    print("Backup verified: YES")
    print("CSS exported: YES")
    print("RESULT: PASS")

# ========================================
# INITIALIZATION
# ========================================

if __name__ == "__main__":

    rules = scan_css()

    collected = analyze_context(rules)

    contexts = {
        item["context"]
        for item in collected
    }

    global_rules = sum(
        not item["context"]
        for item in collected
    )

    print("\n=== ZUBASTIK CONTEXT ANALYZER ===")

    print(f"Collected rules: {len(collected)}")
    print(f"Global rules: {global_rules}")
    print(f"Nested rules: {len(collected) - global_rules}")
    print(f"Unique contexts: {len(contexts)}")

    print("RESULT: PASS")
    
    exact_duplicates, repeated_selectors = (
        detect_duplicates(collected)
    )
    
    approved, manual_review = (
        analyze_safety(exact_duplicates)
    )
    
    generate_preview(approved)
    
    export_css()