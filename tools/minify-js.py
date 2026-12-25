from pathlib import Path
import subprocess
import shutil

ROOT_DIR = Path(__file__).resolve().parent.parent

JS_DIR = ROOT_DIR / "js"

TERSER_FILE = (
    ROOT_DIR
    / "node_modules"
    / "terser"
    / "bin"
    / "terser"
)

NODE = shutil.which("node")

# ========================================
# 01 — JAVASCRIPT SCANNER
# ========================================

def scan_js():

    if not NODE:
        raise RuntimeError("Node.js not found")

    if not TERSER_FILE.is_file():
        raise FileNotFoundError(TERSER_FILE)

    files = sorted(
        file for file in JS_DIR.glob("*.js")
        if file.is_file()
        and not file.is_symlink()
        and not file.name.endswith(".min.js")
    )

    if not files:
        raise RuntimeError("No JavaScript files found")

    total_size = 0
    total_lines = 0
    errors = 0

    print("=== ZUBASTIK JS SCANNER ===")

    for file in files:

        size = file.stat().st_size

        lines = len(
            file.read_text(
                encoding="utf-8"
            ).splitlines()
        )

        total_size += size
        total_lines += lines

        result = subprocess.run(
            [NODE, "--check", str(file)],
            capture_output=True,
            text=True
        )

        status = "PASS"

        if result.returncode != 0:
            errors += 1
            status = "FAIL"

        print(
            f"[{status}] {file.name} | "
            f"{lines} lines | "
            f"{size / 1024:.2f} KiB"
        )

        if status == "FAIL":
            print(result.stderr)

    print("\n=== SCANNER SUMMARY ===")
    print(f"JavaScript files: {len(files)}")
    print(f"Total lines: {total_lines}")
    print(f"Total size: {total_size / 1024:.2f} KiB")
    print(f"Syntax errors: {errors}")
    print("Files modified: 0")

    if errors:
        raise RuntimeError("JavaScript validation failed")

    print("RESULT: PASS")

    return files

# ========================================
# 02 — MINIFICATION ENGINE
# ========================================

def minify_js(files):

    generated = []

    print("\n=== ZUBASTIK JS MINIFIER ===")

    for source in files:

        output = source.with_suffix(".min.js")

        result = subprocess.run(
            [
                NODE,
                str(TERSER_FILE),
                str(source),
                "--comments", "some"
            ],
            capture_output=True
        )

        if result.returncode != 0:
            raise RuntimeError(
                result.stderr.decode(
                    "utf-8",
                    errors="replace"
                )
            )

        if not result.stdout.strip():
            raise RuntimeError(
                f"Empty output: {source.name}"
            )

        if output.is_symlink():
            raise RuntimeError(
                f"Unsafe output: {output.name}"
            )

        output.write_bytes(result.stdout)

        generated.append((source, output))

        print(
            f"[PASS] {source.name} "
            f"-> {output.name}"
        )

    print(f"\nGenerated files: {len(generated)}")
    print("Original files modified: 0")
    print("RESULT: PASS")

    return generated

# ========================================
# 03 — SIZE COMPARISON
# ========================================

def compare_sizes(generated):

    total_original = 0
    total_minified = 0

    print("\n=== ZUBASTIK JS SIZE COMPARISON ===")

    for source, output in generated:

        original = source.stat().st_size
        minified = output.stat().st_size

        saved = original - minified
        reduction = saved / original * 100

        total_original += original
        total_minified += minified

        print(
            f"{source.name} | "
            f"{original / 1024:.2f} KiB -> "
            f"{minified / 1024:.2f} KiB | "
            f"Reduction: {reduction:.2f}%"
        )

    saved = total_original - total_minified
    reduction = saved / total_original * 100

    print("\n=== OPTIMIZATION SUMMARY ===")

    print(f"Files: {len(generated)}")
    print(f"Original: {total_original / 1024:.2f} KiB")
    print(f"Minified: {total_minified / 1024:.2f} KiB")
    print(f"Saved: {saved / 1024:.2f} KiB")
    print(f"Saved bytes: {saved}")
    print(f"Reduction: {reduction:.2f}%")

    if saved <= 0:
        raise RuntimeError("No size reduction")

    print("RESULT: PASS")

# ========================================
# 04 — SYNTAX VALIDATION
# ========================================

def validate_js(generated):

    passed = 0
    failed = 0

    print("\n=== ZUBASTIK JS VALIDATION ===")

    for source, output in generated:

        result = subprocess.run(
            [NODE, "--check", str(output)],
            capture_output=True,
            text=True
        )

        if result.returncode == 0:

            passed += 1

            print(f"[PASS] {output.name}")

        else:

            failed += 1

            print(f"[FAIL] {output.name}")
            print(result.stderr)

    print("\n=== VALIDATION SUMMARY ===")

    print(f"Files checked: {len(generated)}")
    print(f"Passed: {passed}")
    print(f"Failed: {failed}")

    if failed:
        raise RuntimeError(
            "Minified JavaScript validation failed"
        )

    print("RESULT: PASS")

# ========================================
# INITIALIZATION
# ========================================

if __name__ == "__main__":

    files = scan_js()
    generated = minify_js(files)
    compare_sizes(generated)
    validate_js(generated)