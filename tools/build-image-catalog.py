from pathlib import Path
import json
import re
import hashlib


# ============================================
# ZUBASTIK IMAGE CATALOG ENGINE 1.0
# ============================================

ROOT_DIR = Path(__file__).resolve().parent.parent

DATA_DIR = ROOT_DIR / "data"
IMAGES_DIR = ROOT_DIR / "images"
OPTIMIZED_DIR = IMAGES_DIR / "optimized"

MANIFEST_FILE = DATA_DIR / "image-manifest.json"
CATALOG_FILE = DATA_DIR / "image-catalog.json"

FILENAME_PATTERN = re.compile(
    r"image-[a-f0-9]{20}-[1-9][0-9]*\.webp"
)


def positive_integer(value):

    return type(value) is int and value > 0


def validate_path(path):

    if path.is_symlink() or path.resolve() != path:
        raise ValueError(f"Unsafe path: {path}")

    if not path.is_file():
        raise ValueError(f"Missing file: {path}")


def build_catalog(manifest):

    if (
        manifest["version"] != "1.0"
        or manifest["format"] != "webp"
        or not isinstance(manifest["images"], dict)
    ):
        raise ValueError("Invalid manifest structure.")

    catalog = {
        "version": "1.0",
        "images": {}
    }

    variant_count = 0
    used_files = set()

    for source, entry in manifest["images"].items():

        source_path = ROOT_DIR / source

        if (
            not source.startswith("images/")
            or not source_path.resolve().is_relative_to(
                IMAGES_DIR
            )
            or source_path.resolve().is_relative_to(
                OPTIMIZED_DIR
            )
            or source_path.relative_to(ROOT_DIR).as_posix()
            != source
        ):
            raise ValueError(f"Invalid source: {source}")

        validate_path(source_path)

        width = entry["width"]
        height = entry["height"]
        original_bytes = entry["originalBytes"]

        if not all(
            positive_integer(value)
            for value in (width, height, original_bytes)
        ):
            raise ValueError("Invalid original metadata.")

        if source_path.stat().st_size != original_bytes:
            raise ValueError(f"Source size changed: {source}")

        fingerprint = hashlib.sha256(
            source.encode("utf-8")
        ).hexdigest()[:20]

        widths = []
        previous_width = 0

        for variant in entry["variants"]:

            variant_width = variant["width"]
            variant_height = variant["height"]
            variant_bytes = variant["bytes"]

            if not all(
                positive_integer(value)
                for value in (
                    variant_width,
                    variant_height,
                    variant_bytes
                )
            ):
                raise ValueError("Invalid variant metadata.")

            if not previous_width < variant_width <= width:
                raise ValueError("Invalid variant width.")

            expected_height = max(
                1, round(height * variant_width / width)
            )

            if variant_height != expected_height:
                raise ValueError("Invalid aspect ratio.")

            if variant_bytes >= original_bytes:
                raise ValueError("Variant is not optimized.")

            filename = (
                f"image-{fingerprint}-{variant_width}.webp"
            )

            if not FILENAME_PATTERN.fullmatch(filename):
                raise ValueError("Invalid filename.")

            expected_src = f"images/optimized/{filename}"

            if variant["src"] != expected_src:
                raise ValueError("Unexpected variant path.")

            output_path = OPTIMIZED_DIR / filename

            validate_path(output_path)

            if output_path.stat().st_size != variant_bytes:
                raise ValueError("Variant size mismatch.")

            if filename in used_files:
                raise ValueError("Duplicate variant.")

            used_files.add(filename)

            widths.append(variant_width)
            previous_width = variant_width
            variant_count += 1

        if widths:

            catalog["images"][source] = [
                width,
                height,
                fingerprint,
                widths
            ]

    if not variant_count:
        raise ValueError("No optimized variants found.")

    return catalog, variant_count


def main():

    print("=" * 60)
    print("ZUBASTIK IMAGE CATALOG ENGINE 1.0")
    print("=" * 60)

    try:

        validate_path(MANIFEST_FILE)

        if CATALOG_FILE.exists() or CATALOG_FILE.is_symlink():
            raise ValueError(
                "Catalog already exists. No files overwritten."
            )

        manifest = json.loads(
            MANIFEST_FILE.read_text(encoding="utf-8")
        )

        catalog, variant_count = build_catalog(manifest)

        encoded = json.dumps(
            catalog,
            ensure_ascii=False,
            separators=(",", ":"),
            allow_nan=False
        ).encode("utf-8")

        original_size = MANIFEST_FILE.stat().st_size
        compact_size = len(encoded)

        reduction = (
            1 - compact_size / original_size
        ) * 100

        with CATALOG_FILE.open("xb") as output:
            output.write(encoded)

        print(f"Manifest entries: {len(manifest['images'])}")
        print(f"Catalog entries: {len(catalog['images'])}")
        print(f"Verified variants: {variant_count}")
        print(f"Manifest size: {original_size / 1024:.2f} KiB")
        print(f"Catalog size: {compact_size / 1024:.2f} KiB")
        print(f"Reduction: {reduction:.2f}%")

        print("Images converted: 0")
        print("Original images modified: 0")
        print("Manifest modified: 0")

        print("[STATUS] IMAGE CATALOG SUCCESSFUL")

        return 0

    except (OSError, ValueError, KeyError, TypeError) as error:

        print(f"[ERROR] {error}")

        return 1


if __name__ == "__main__":

    raise SystemExit(main())
