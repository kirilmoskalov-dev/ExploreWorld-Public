from pathlib import Path
from collections import Counter
from io import BytesIO
from PIL import Image, ImageOps
import argparse
import hashlib
import json
import warnings


# ============================================
# EXPLOREWORLD — ZUBASTIK IMAGE ENGINE
# Version 1.0 — Responsive Image Generator
# ============================================

ROOT_DIR = Path(__file__).resolve().parent.parent

IMAGES_DIR = ROOT_DIR / "images"
OPTIMIZED_DIR = IMAGES_DIR / "optimized"
PREVIEW_DIR = ROOT_DIR / "image-optimization-preview"

DATA_DIR = ROOT_DIR / "data"
MANIFEST_FILE = DATA_DIR / "image-manifest.json"

SUPPORTED_EXTENSIONS = {
    ".jpg", ".jpeg", ".png", ".webp",
    ".avif", ".gif", ".bmp", ".tiff", ".tif"
}

LARGE_FILE_LIMIT = 1024 * 1024
LARGE_DIMENSION_LIMIT = 1920
TOP_IMAGES_LIMIT = 15

WEBP_QUALITY = 82
WEBP_METHOD = 6

RESPONSIVE_WIDTHS = (480, 800, 1280, 1920)

# ============================================
# IMAGE PROTECTION CONFIGURATION
# ============================================

PROTECTED_DIRECTORIES = {
    "flags",
    "flags_webexploreword",
    "holiday"
}

PROTECTED_FILENAMES = {
    "cl.png",
    "si.png",
    "nl-flag.png",
    "ru-flag.png",
    "uk-flag.png",
    "usa-flag.png",
    "twin-towers-before.jpg"
}

PROTECTED_KEYWORDS = (
    "mariupol",
    "memorial",
    "remembrance",
    "history",
    "zubastik",
    "protocol",
    "error-703",
    "gateway",
    "chernobyl",
    "chornobyl",
    "auschwitz",
    "hiroshima",
    "nagasaki",
    "bucha",
    "holocaust"
)

PREVIEW_IMAGES = [
    "grand-bazaar.jpg",
    "delft.jpg",
    "orlando.jpg",
    "ljubljana.jpg",
    "bergen-ulriken.jpg"
]

IMAGE_ERRORS = (
    OSError,
    ValueError,
    Image.DecompressionBombError,
    Image.DecompressionBombWarning
)


# ============================================
# 01 — UTILITIES
# ============================================

def format_size(size_bytes):

    if size_bytes >= 1024 * 1024:
        return f"{size_bytes / (1024 * 1024):.2f} MiB"

    if size_bytes >= 1024:
        return f"{size_bytes / 1024:.2f} KiB"

    return f"{size_bytes} B"


def print_header(title):

    print("\n" + "=" * 60)
    print(title)
    print("=" * 60)


def relative_path(path):

    return path.relative_to(ROOT_DIR).as_posix()


def path_exists(path):

    return path.exists() or path.is_symlink()


def validate_directory(path):

    if not path.is_dir():
        raise ValueError(f"Invalid directory: {path}")

    if path.resolve() != path:
        raise ValueError(f"Redirected directory: {path}")


def validate_source(path):

    if path.is_symlink() or not path.is_file():
        raise ValueError(f"Invalid source: {path}")

    if not path.resolve().is_relative_to(IMAGES_DIR):
        raise ValueError(f"Unsafe source path: {path}")

    if path.resolve().is_relative_to(OPTIMIZED_DIR):
        raise ValueError("Optimized files cannot be sources.")

    if path.resolve() != path:
        raise ValueError(f"Redirected source: {path}")


# ============================================
# 02 — IMAGE SCANNER
# ============================================

def find_images():

    validate_directory(IMAGES_DIR)

    image_files = []

    for file_path in IMAGES_DIR.rglob("*"):

        if file_path.is_relative_to(OPTIMIZED_DIR):
            continue

        if file_path.is_symlink():
            continue

        if not file_path.is_file():
            continue

        if file_path.resolve() != file_path:
            continue

        if file_path.suffix.lower() not in SUPPORTED_EXTENSIONS:
            continue

        validate_source(file_path)

        image_files.append(file_path)

    return sorted(image_files)


def analyze_image(file_path):

    try:

        validate_source(file_path)

        with warnings.catch_warnings():

            warnings.simplefilter(
                "error",
                Image.DecompressionBombWarning
            )

            with Image.open(file_path) as image:

                width, height = image.size

                orientation = image.getexif().get(274, 1)

                if orientation in (5, 6, 7, 8):
                    width, height = height, width

                return {
                    "path": file_path,
                    "format": image.format or "UNKNOWN",
                    "mode": image.mode,
                    "width": width,
                    "height": height,
                    "size": file_path.stat().st_size,
                    "animated": getattr(
                        image, "is_animated", False
                    )
                }

    except IMAGE_ERRORS as error:

        print(f"[ERROR] {file_path.name}: {error}")

        return None


def scan_images(image_files):

    results = []
    failed = []

    print("\n[SCANNER] Analyzing images...\n")

    total = len(image_files)

    for index, file_path in enumerate(image_files, start=1):

        result = analyze_image(file_path)

        if result is None:
            failed.append(file_path)
        else:
            results.append(result)

        if index % 50 == 0 or index == total:
            print(f"[PROGRESS] {index}/{total}")

    return results, failed


# ============================================
# 03 — ANALYSIS REPORT
# ============================================

def print_summary(results, failed):

    total_size = sum(item["size"] for item in results)

    large_files = sum(
        item["size"] > LARGE_FILE_LIMIT
        for item in results
    )

    large_dimensions = sum(
        max(item["width"], item["height"])
        > LARGE_DIMENSION_LIMIT
        for item in results
    )

    animated = sum(item["animated"] for item in results)

    print_header("ZUBASTIK IMAGE ENGINE — ANALYSIS REPORT")

    print(f"Analyzed images: {len(results)}")
    print(f"Failed images: {len(failed)}")
    print(f"Total analyzed size: {format_size(total_size)}")
    print(f"Images larger than 1 MiB: {large_files}")
    print(f"Images above 1920 px: {large_dimensions}")
    print(f"Animated images: {animated}")

    if results:
        print(
            f"Average image size: "
            f"{format_size(total_size / len(results))}"
        )

    print("\nIMAGE FORMATS")
    print("-" * 50)

    formats = Counter(item["format"] for item in results)

    for image_format, count in formats.most_common():
        print(f"{image_format:<12} {count:>6}")

    print("\nTOP LARGEST IMAGES")
    print("-" * 70)

    largest = sorted(
        results,
        key=lambda item: item["size"],
        reverse=True
    )[:TOP_IMAGES_LIMIT]

    for index, item in enumerate(largest, start=1):

        print(f"\n{index}. {relative_path(item['path'])}")
        print(f"   Size: {format_size(item['size'])}")
        print(
            f"   Resolution: "
            f"{item['width']} x {item['height']}"
        )
        print(f"   Format: {item['format']}")

    if failed:

        print("\nFAILED IMAGE FILES")

        for path in failed:
            print(relative_path(path))

    print("\nMODE: READ ONLY")
    print("Original images modified: 0")
    print("Images deleted: 0")
    print("Images converted: 0")


# ============================================
# 04 — IMAGE PREPARATION
# ============================================

def prepare_image(source_path):

    validate_source(source_path)

    with warnings.catch_warnings():

        warnings.simplefilter(
            "error",
            Image.DecompressionBombWarning
        )

        with Image.open(source_path) as original:

            if getattr(original, "is_animated", False):
                raise ValueError("Animated image is not supported.")

            original.load()

            image = ImageOps.exif_transpose(original)

            # Avoid silently changing unusual color spaces.
            if image.mode not in {
                "RGB", "RGBA", "L", "LA", "P", "PA"
            }:
                raise ValueError(
                    f"Unsupported color mode: {image.mode}"
                )

            has_alpha = (
                "A" in image.getbands()
                or "transparency" in image.info
            )

            icc_profile = image.info.get("icc_profile")

            # Grayscale ICC profiles need separate handling
            # when converting to RGB.
            if icc_profile and image.mode in {"L", "LA"}:
                raise ValueError(
                    "Grayscale ICC profile requires manual review."
                )

            prepared = image.convert(
                "RGBA" if has_alpha else "RGB"
            )

            return prepared, icc_profile


# ============================================
# 05 — WEBP ENCODER
# ============================================

def encode_webp(image, target_width, icc_profile=None):

    width = min(target_width, image.width)

    height = max(
        1,
        round(image.height * width / image.width)
    )

    if (width, height) == image.size:
        resized = image.copy()
    else:
        resized = image.resize(
            (width, height),
            Image.Resampling.LANCZOS
        )

    try:

        buffer = BytesIO()

        save_options = {
            "format": "WEBP",
            "quality": WEBP_QUALITY,
            "method": WEBP_METHOD
        }

        if icc_profile:
            save_options["icc_profile"] = icc_profile

        resized.save(buffer, **save_options)

        data = buffer.getvalue()

        with Image.open(BytesIO(data)) as verified:

            verified.load()

            if verified.format != "WEBP":
                raise ValueError("Invalid WebP format.")

            if verified.size != resized.size:
                raise ValueError("Invalid WebP dimensions.")

            if resized.mode == "RGBA":

                expected_alpha = resized.getchannel("A")

                actual_alpha = verified.convert(
                    "RGBA"
                ).getchannel("A")

                if expected_alpha.tobytes() != actual_alpha.tobytes():
                    raise ValueError("Alpha channel mismatch.")

        return data, width, height

    finally:

        resized.close()


def write_new_file(path, data):

    if path.resolve() != path:
        raise ValueError(f"Unsafe output path: {path}")

    # Exclusive creation: never overwrite existing files.
    with path.open("xb") as output:
        output.write(data)


# ============================================
# 06 — PREVIEW MODE
# ============================================

def run_preview_conversion():

    print_header("ZUBASTIK IMAGE ENGINE — WEBP PREVIEW")

    if path_exists(PREVIEW_DIR):
        raise ValueError(
            "Preview directory already exists. "
            "No files overwritten."
        )

    source_paths = [
        IMAGES_DIR / filename
        for filename in PREVIEW_IMAGES
    ]

    for path in source_paths:
        validate_source(path)

    PREVIEW_DIR.mkdir(exist_ok=False)

    original_total = 0
    optimized_total = 0

    converted = 0
    skipped = 0
    failed = 0

    for source_path in source_paths:

        try:

            source_size = source_path.stat().st_size

            image, profile = prepare_image(source_path)

            try:

                original_dimensions = image.size

                # Limit both dimensions to 1920 px.
                target_width = min(
                    image.width,
                    1920,
                    max(
                        1,
                        round(image.width * 1920 / image.height)
                    )
                )

                data, width, height = encode_webp(
                    image, target_width, profile
                )

            finally:

                image.close()

            if len(data) >= source_size:

                skipped += 1

                print(f"[SKIPPED] {source_path.name}")

                continue

            output_path = (
                PREVIEW_DIR / f"{source_path.stem}.webp"
            )

            write_new_file(output_path, data)

            converted += 1

            original_total += source_size
            optimized_total += len(data)

            reduction = (1 - len(data) / source_size) * 100

            print(f"\n[CONVERTED] {source_path.name}")
            print(f"Original: {format_size(source_size)}")
            print(f"Optimized: {format_size(len(data))}")
            print(
                f"Resolution: "
                f"{original_dimensions[0]} x "
                f"{original_dimensions[1]} -> "
                f"{width} x {height}"
            )
            print(f"Reduction: {reduction:.2f}%")

        except IMAGE_ERRORS as error:

            failed += 1

            print(f"[ERROR] {source_path.name}: {error}")

    print_header("WEBP PREVIEW REPORT")

    print(f"Converted: {converted}")
    print(f"Skipped: {skipped}")
    print(f"Failed: {failed}")
    print(f"Original total: {format_size(original_total)}")
    print(f"Optimized total: {format_size(optimized_total)}")

    if original_total:

        reduction = (
            1 - optimized_total / original_total
        ) * 100

        print(f"Total reduction: {reduction:.2f}%")

    print("Original images modified: 0")
    print("Original images deleted: 0")

    if failed or not converted:

        print("[STATUS] PREVIEW INCOMPLETE")

        return 1

    print("[STATUS] WEBP PREVIEW SUCCESSFUL")

    return 0

# ============================================
# IMAGE PROTECTION LAYER
# ============================================

def is_protected_image(source_path):

    relative = source_path.relative_to(IMAGES_DIR)

    filename = relative.name.casefold()

    directories = {
        part.casefold()
        for part in relative.parts[:-1]
    }

    if directories & PROTECTED_DIRECTORIES:
        return True

    if filename in PROTECTED_FILENAMES:
        return True

    if any(
        keyword in filename
        for keyword in PROTECTED_KEYWORDS
    ):
        return True

    return False


# ============================================
# 07 — RESPONSIVE IMAGE PLANNER
# ============================================

def get_responsive_widths(original_width):

    if original_width <= 0:
        raise ValueError("Invalid original width.")

    return sorted({
        min(width, original_width)
        for width in RESPONSIVE_WIDTHS
    })


def create_output_filename(source_path, width):

    source_key = relative_path(source_path)

    fingerprint = hashlib.sha256(
        source_key.encode("utf-8")
    ).hexdigest()[:20]

    return f"image-{fingerprint}-{width}.webp"


def build_responsive_plan(results):

    plan = []
    used_names = set()
    skipped = 0

    for item in results:

        if is_protected_image(item["path"]):

            print(
                f"[PROTECTED] "
                f"{relative_path(item['path'])}"
            )

            continue

        if item["animated"]:

            skipped += 1

            continue

        variants = []

        widths = get_responsive_widths(item["width"])

        for width in widths:

            filename = create_output_filename(
                item["path"], width
            )

            if filename in used_names:
                raise ValueError(
                    f"Filename collision: {filename}"
                )

            used_names.add(filename)

            variants.append({
                "width": width,
                "filename": filename
            })

        plan.append({
            "source": item["path"],
            "original_size": item["size"],
            "original_width": item["width"],
            "original_height": item["height"],
            "variants": variants
        })

    return plan, skipped


def print_responsive_plan(plan, skipped):

    print_header("RESPONSIVE IMAGE GENERATOR — PLAN")

    total_variants = sum(
        len(item["variants"])
        for item in plan
    )

    total_original_size = sum(
        item["original_size"]
        for item in plan
    )

    distribution = Counter(
        variant["width"]
        for item in plan
        for variant in item["variants"]
    )

    print(f"Source images: {len(plan)}")
    print(f"Animated images skipped: {skipped}")
    print(f"Planned WebP variants: {total_variants}")
    print(
        f"Original size: "
        f"{format_size(total_original_size)}"
    )

    print("\nWIDTH DISTRIBUTION")
    print("-" * 50)

    for width, count in sorted(distribution.items()):
        print(f"{width:>5} px: {count}")

    print("\nEXAMPLE OUTPUT")
    print("-" * 50)

    for item in plan[:5]:

        print(f"\nSource: {relative_path(item['source'])}")

        for variant in item["variants"]:
            print(
                f"  {variant['width']} px -> "
                f"{variant['filename']}"
            )

    print(f"\nOutput directory: {OPTIMIZED_DIR}")
    print(f"Manifest: {MANIFEST_FILE}")


# ============================================
# 08 — RESPONSIVE EXPORT ENGINE
# ============================================

def export_responsive_images(plan):

    print_header("RESPONSIVE IMAGE GENERATOR — EXPORT")

    validate_directory(IMAGES_DIR)
    validate_directory(DATA_DIR)

    if path_exists(OPTIMIZED_DIR):
        raise ValueError(
            "Optimized directory already exists. "
            "No files overwritten."
        )

    if path_exists(MANIFEST_FILE):
        raise ValueError(
            "Manifest already exists. "
            "No files overwritten."
        )

    if not plan:
        raise ValueError("No images available for export.")

    OPTIMIZED_DIR.mkdir(exist_ok=False)

    manifest = {
        "version": "1.0",
        "format": "webp",
        "quality": WEBP_QUALITY,
        "images": {}
    }

    generated = 0
    skipped = 0
    failed = 0

    original_total = 0
    optimized_total = 0

    total = len(plan)

    for index, item in enumerate(plan, start=1):

        source_path = item["source"]
        
        try:
            
            if is_protected_image(source_path):
                raise ValueError(
                     "Protected image cannot be exported."
                )
                
            image, profile = prepare_image(source_path)


            variants = []

            try:

                if image.size != (
                    item["original_width"],
                    item["original_height"]
                ):
                    raise ValueError(
                        "Source dimensions changed after scan."
                    )

                source_size = source_path.stat().st_size

                if source_size != item["original_size"]:
                    raise ValueError(
                        "Source size changed after scan."
                    )

                for variant in item["variants"]:

                    data, width, height = encode_webp(
                        image,
                        variant["width"],
                        profile
                    )

                    # Keep only useful, smaller variants.
                    if len(data) >= source_size:

                        skipped += 1

                        continue

                    output_path = (
                        OPTIMIZED_DIR / variant["filename"]
                    )

                    write_new_file(output_path, data)

                    variants.append({
                        "src": relative_path(output_path),
                        "width": width,
                        "height": height,
                        "bytes": len(data)
                    })

                    generated += 1

                    optimized_total += len(data)

            finally:

                image.close()

            original_total += source_size

            manifest["images"][relative_path(source_path)] = {
                "width": item["original_width"],
                "height": item["original_height"],
                "originalBytes": source_size,
                "variants": variants
            }

        except IMAGE_ERRORS as error:

            failed += 1

            print(f"[ERROR] {source_path.name}: {error}")

        if index % 25 == 0 or index == total:

            print(
                f"[PROGRESS] {index}/{total} | "
                f"Generated: {generated}"
            )

    print_header("RESPONSIVE EXPORT REPORT")

    print(f"Generated variants: {generated}")
    print(f"Skipped variants: {skipped}")
    print(f"Failed source images: {failed}")
    print(
        f"Processed original size: "
        f"{format_size(original_total)}"
    )
    print(
        f"All generated variants: "
        f"{format_size(optimized_total)}"
    )

    print("Original images modified: 0")
    print("Original images deleted: 0")

    if failed or not generated:

        print("[STATUS] EXPORT INCOMPLETE")
        print("Manifest not published.")
        print("Review partial output before retrying.")

        return 1

    # Verify all generated files before publishing manifest.
    for entry in manifest["images"].values():

        for variant in entry["variants"]:

            output_path = ROOT_DIR / variant["src"]

            if not output_path.resolve().is_relative_to(
                OPTIMIZED_DIR
            ):
                raise ValueError("Unsafe manifest path.")

            if output_path.stat().st_size != variant["bytes"]:
                raise ValueError("Generated file size mismatch.")

            with Image.open(output_path) as verified:

                verified.load()

                if verified.format != "WEBP":
                    raise ValueError("Invalid generated format.")

                if verified.size != (
                    variant["width"],
                    variant["height"]
                ):
                    raise ValueError("Generated dimensions mismatch.")

    manifest_data = json.dumps(
        manifest,
        ensure_ascii=False,
        separators=(",", ":"),
        allow_nan=False
    ).encode("utf-8")

    write_new_file(MANIFEST_FILE, manifest_data)

    print(f"Manifest entries: {len(manifest['images'])}")
    print(f"Manifest size: {format_size(len(manifest_data))}")

    print("[STATUS] RESPONSIVE EXPORT SUCCESSFUL")

    return 0


# ============================================
# 09 — MAIN ENGINE
# ============================================

def main():

    parser = argparse.ArgumentParser(
        description="Zubastik Image Engine 1.0"
    )

    modes = parser.add_mutually_exclusive_group()

    modes.add_argument(
        "--preview",
        action="store_true",
        help="Convert selected preview images"
    )

    modes.add_argument(
        "--plan",
        action="store_true",
        help="Plan responsive variants without writing files"
    )

    modes.add_argument(
        "--export",
        action="store_true",
        help="Generate responsive WebP files and manifest"
    )

    args = parser.parse_args()

    try:

        validate_directory(IMAGES_DIR)

        if args.preview:
            return run_preview_conversion()

        print_header(
            "EXPLOREWORLD — ZUBASTIK IMAGE ENGINE 1.0"
        )

        print(f"Images directory: {IMAGES_DIR}")

        image_files = find_images()

        print(f"Discovered images: {len(image_files)}")

        if not image_files:

            print("[WARNING] No supported images found.")

            return 1

        results, failed = scan_images(image_files)

        if not args.plan and not args.export:

            print_summary(results, failed)

            if failed:

                print("[STATUS] COMPLETED WITH ERRORS")

                return 1

            print("[STATUS] IMAGE SCAN SUCCESSFUL")

            return 0

        if failed:
            raise ValueError(
                "Image scan contains errors. "
                "Export is blocked."
            )

        plan, skipped = build_responsive_plan(results)

        print_responsive_plan(plan, skipped)

        if args.export:
            return export_responsive_images(plan)

        print("\nMODE: DRY RUN")
        print("Files created: 0")
        print("Original images modified: 0")
        print("Original images deleted: 0")

        print("[STATUS] RESPONSIVE PLAN SUCCESSFUL")

        return 0

    except IMAGE_ERRORS as error:

        print(f"\n[ERROR] {error}")

        return 1


if __name__ == "__main__":

    raise SystemExit(main())
