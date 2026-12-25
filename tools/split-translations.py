from pathlib import Path
from collections import Counter
import argparse
import hashlib
import json5
import json
import re
import tempfile
import unicodedata


# ========================================
# EXPLOREWORLD — ZUBASTIK DATA ENGINE
# Version 2.0
# ========================================

ROOT_DIR = Path(__file__).resolve().parent.parent

DATA_DIR = ROOT_DIR / "data"

SOURCE_FILE = DATA_DIR / "city-translations.js"
CITIES_FILE = DATA_DIR / "cities.js"

CATALOG_FILE = DATA_DIR / "city-card-translations.js"
DETAILS_DIR = DATA_DIR / "city-details"

LANGUAGES = ("nl", "uk", "ru")

REQUIRED_FIELDS = (
    "name",
    "country",
    "continent",
    "description",
    "story",
    "placesTitle"
)


class ObjectPairs(list):
    pass


# ========================================
# 01 — SOURCE LOADER
# ========================================

def load_source(file_path):

    if not file_path.is_file():
        raise FileNotFoundError(
            f"Source not found: {file_path.name}"
        )

    source = file_path.read_text(encoding="utf-8-sig")

    print(f"[OK] Source: {file_path.name}")

    print(
        f"[INFO] Size: "
        f"{file_path.stat().st_size / 1024:.2f} KiB"
    )

    print(f"[INFO] Lines: {len(source.splitlines())}")

    return source


# ========================================
# 02 — JAVASCRIPT SOURCE PARSER
# ========================================

def parse_source(source, variable_name, root_type):

    if root_type == "object":
        pattern = r"(\{.*\})"

    elif root_type == "array":
        pattern = r"(\[.*\])"

    else:
        raise ValueError("Unsupported root type.")

    match = re.fullmatch(
        rf"\s*const\s+{re.escape(variable_name)}"
        rf"\s*=\s*{pattern}\s*;?\s*",
        source,
        re.DOTALL
    )

    if not match:
        raise ValueError(
            f"Unexpected JavaScript structure: "
            f"{variable_name}"
        )

    data = json5.loads(
        match.group(1),
        object_pairs_hook=ObjectPairs,
        allow_duplicate_keys=True
    )

    if root_type == "object":

        if not isinstance(data, ObjectPairs):
            raise ValueError("Invalid root object.")

    elif root_type == "array":

        if type(data) is not list:
            raise ValueError("Invalid root array.")

    print(f"[OK] Parsed: {variable_name}")

    return data


# ========================================
# 03 — SAFE OBJECT CONVERTER
# ========================================

def convert_to_dict(
    value,
    path="root",
    allow_identical=True
):

    if isinstance(value, ObjectPairs):

        result = {}

        for key, item in value:

            current_path = f"{path}/{key}"

            converted = convert_to_dict(
                item,
                current_path,
                allow_identical
            )

            if key in result:

                if (
                    not allow_identical
                    or result[key] != converted
                ):
                    raise ValueError(
                        f"Duplicate key conflict: "
                        f"{current_path}"
                    )

            result[key] = converted

        return result

    if isinstance(value, list):

        return [
            convert_to_dict(
                item,
                f"{path}/{index}",
                allow_identical
            )
            for index, item in enumerate(value)
        ]

    return value


# ========================================
# 04 — DUPLICATE ANALYZER
# ========================================

def analyze_duplicates(data):

    print("\n--- DUPLICATE ANALYSIS ---")

    counts = Counter(
        name for name, value in data
    )

    print(f"[INFO] City entries: {len(data)}")
    print(f"[INFO] Unique cities: {len(counts)}")

    duplicates = {
        name: count
        for name, count in counts.items()
        if count > 1
    }

    if not duplicates:

        print("[OK] No duplicate cities.")
        return

    for city_name, count in duplicates.items():

        print(
            f"[WARNING] {city_name}: "
            f"{count} entries"
        )

        entries = [
            convert_to_dict(value, city_name)
            for name, value in data
            if name == city_name
        ]

        identical = all(
            entry == entries[0]
            for entry in entries
        )

        if identical:

            print(f"[IDENTICAL] {city_name}")

        else:

            raise ValueError(
                f"Conflicting city entries: "
                f"{city_name}"
            )


# ========================================
# 05 — DATA INTEGRITY VALIDATOR
# ========================================

def is_valid_text(value):

    return (
        isinstance(value, str)
        and bool(value.strip())
    )


def validate_data(data):

    print("\n--- DATA INTEGRITY VALIDATION ---")

    errors = []

    checked_languages = 0
    checked_places = 0

    if not data:
        errors.append("Translation source is empty.")

    for city_name, languages in data.items():

        if not is_valid_text(city_name):
            errors.append("Invalid city name.")

        if not isinstance(languages, dict):

            errors.append(
                f"{city_name}: invalid language object"
            )

            continue

        unexpected = set(languages) - set(LANGUAGES)

        for language in sorted(unexpected):

            errors.append(
                f"{city_name}: unexpected language "
                f"{language}"
            )

        for language in LANGUAGES:

            translation = languages.get(language)

            if not isinstance(translation, dict):

                errors.append(
                    f"{city_name}: missing or invalid "
                    f"{language}"
                )

                continue

            checked_languages += 1

            for field in REQUIRED_FIELDS:

                if not is_valid_text(
                    translation.get(field)
                ):

                    errors.append(
                        f"{city_name}/{language}: "
                        f"invalid {field}"
                    )

            places = translation.get("places")

            if not isinstance(places, dict):

                errors.append(
                    f"{city_name}/{language}: "
                    "invalid places object"
                )

                continue

            for place_id, place in places.items():

                checked_places += 1

                if not is_valid_text(place_id):

                    errors.append(
                        f"{city_name}/{language}: "
                        "invalid place ID"
                    )

                if not isinstance(place, dict):

                    errors.append(
                        f"{city_name}/{language}/"
                        f"{place_id}: invalid object"
                    )

                    continue

                for field in ("name", "description"):

                    if not is_valid_text(
                        place.get(field)
                    ):

                        errors.append(
                            f"{city_name}/{language}/"
                            f"{place_id}: invalid {field}"
                        )

    print(f"[INFO] Cities checked: {len(data)}")

    print(
        f"[INFO] Language records checked: "
        f"{checked_languages}"
    )

    print(
        f"[INFO] Place translations checked: "
        f"{checked_places}"
    )

    report_errors(errors)

    print("[PASSED] Data structure validated.")


# ========================================
# 06 — ERROR REPORTER
# ========================================

def report_errors(errors):

    print(f"[INFO] Validation errors: {len(errors)}")

    if errors:

        for error in errors:
            print(f"[ERROR] {error}")

        raise ValueError("Data validation failed.")


# ========================================
# 07 — CROSS-FILE INTEGRITY VALIDATOR
# ========================================

def validate_city_ids(cities, translations):

    print("\n--- CROSS-FILE ID VALIDATION ---")

    errors = []

    source_index = {}

    checked_ids = 0

    for city in cities:

        if not isinstance(city, dict):

            errors.append("Invalid English city object.")
            continue

        city_name = city.get("name")

        if not is_valid_text(city_name):

            errors.append("Missing English city name.")
            continue

        if city_name in source_index:

            errors.append(
                f"Duplicate English city: {city_name}"
            )

            continue

        places = city.get("places")

        if not isinstance(places, list):

            errors.append(
                f"{city_name}: invalid English places"
            )

            continue

        place_ids = []

        for place in places:

            if not isinstance(place, dict):

                errors.append(
                    f"{city_name}: invalid place object"
                )

                continue

            place_id = place.get("id")

            if not is_valid_text(place_id):

                errors.append(
                    f"{city_name}: missing place ID"
                )

                continue

            place_ids.append(place_id)

        counts = Counter(place_ids)

        for place_id, count in counts.items():

            if count > 1:

                errors.append(
                    f"{city_name}: duplicate place ID "
                    f"{place_id}"
                )

        source_index[city_name] = set(place_ids)

    source_names = set(source_index)
    translation_names = set(translations)

    for city_name in sorted(
        source_names - translation_names
    ):

        errors.append(
            f"Missing translated city: {city_name}"
        )

    for city_name in sorted(
        translation_names - source_names
    ):

        errors.append(
            f"Unknown translated city: {city_name}"
        )

    for city_name in sorted(
        source_names & translation_names
    ):

        expected_ids = source_index[city_name]

        for language in LANGUAGES:

            actual_ids = set(
                translations[city_name]
                [language]["places"]
            )

            missing_ids = expected_ids - actual_ids

            unexpected_ids = actual_ids - expected_ids

            for place_id in sorted(missing_ids):

                errors.append(
                    f"{city_name}/{language}: "
                    f"missing ID {place_id}"
                )

            for place_id in sorted(unexpected_ids):

                errors.append(
                    f"{city_name}/{language}: "
                    f"unexpected ID {place_id}"
                )

            checked_ids += len(
                expected_ids & actual_ids
            )

    print(
        f"[INFO] English cities: "
        f"{len(source_index)}"
    )

    print(
        f"[INFO] English place IDs: "
        f"{sum(len(ids) for ids in source_index.values())}"
    )

    print(
        f"[INFO] Matching translated IDs: "
        f"{checked_ids}"
    )

    report_errors(errors)

    print("[PASSED] Cross-file integrity validated.")


# ========================================
# 08 — JSON SERIALIZER
# ========================================

def serialize_json(data):

    return json.dumps(
        data,
        ensure_ascii=False,
        separators=(",", ":"),
        allow_nan=False
    )


# ========================================
# 09 — COMPACT CATALOG GENERATOR
# ========================================

def build_catalog(data):

    catalog = {}

    for city_name, languages in data.items():

        catalog[city_name] = {}

        for language in LANGUAGES:

            translation = languages[language]

            catalog[city_name][language] = {
                "name": translation["name"],
                "country": translation["country"]
            }

    return catalog


def build_catalog_js(catalog):

    return (
        "const cityTranslations = "
        + serialize_json(catalog)
        + ";\n"
    )


# ========================================
# 10 — SAFE CITY FILENAME GENERATOR
# ========================================

def create_city_filename(city_name):

    normalized = unicodedata.normalize(
        "NFKD",
        city_name
    )

    ascii_name = normalized.encode(
        "ascii",
        "ignore"
    ).decode("ascii")

    slug = re.sub(
        r"[^a-z0-9]+",
        "-",
        ascii_name.lower()
    ).strip("-")

    slug = slug[:60] or "city"

    fingerprint = hashlib.sha256(
        city_name.encode("utf-8")
    ).hexdigest()[:12]

    return f"city-{slug}-{fingerprint}.json"


# ========================================
# 11 — CITY DETAILS GENERATOR
# ========================================

def build_city_details(data):

    manifest = {}

    details = {}

    for city_name, languages in data.items():

        filename = create_city_filename(city_name)

        if filename in details:

            raise ValueError(
                f"Filename collision: {filename}"
            )

        manifest[city_name] = filename

        details[filename] = languages

    return manifest, details


# ========================================
# 12 — OPTIMIZATION REPORT
# ========================================

def print_optimization_report(catalog_js):

    print("\n--- OPTIMIZATION REPORT ---")

    original_size = SOURCE_FILE.stat().st_size

    catalog_size = len(
        catalog_js.encode("utf-8")
    )

    saved_bytes = original_size - catalog_size

    reduction = (
        saved_bytes / original_size * 100
    )

    print(
        f"[INFO] Original: "
        f"{original_size / 1024:.2f} KiB"
    )

    print(
        f"[INFO] Compact catalog: "
        f"{catalog_size / 1024:.2f} KiB"
    )

    print(
        f"[INFO] Potential reduction: "
        f"{saved_bytes / 1024:.2f} KiB"
    )

    print(f"[INFO] Reduction: {reduction:.2f}%")


# ========================================
# 13 — EXPORT FILE BUILDER
# ========================================

def build_export_files(catalog_js, manifest, details):

    files = {
        CATALOG_FILE: catalog_js,
        DETAILS_DIR / "manifest.json":
            serialize_json(manifest) + "\n"
    }

    for filename, city_data in details.items():

        files[DETAILS_DIR / filename] = (
            serialize_json(city_data) + "\n"
        )

    return files


# ========================================
# 14 — EXPORT VERIFICATION
# ========================================

def verify_export(files, original_data):

    print("\n--- EXPORT VERIFICATION ---")

    manifest = json.loads(
        files[DETAILS_DIR / "manifest.json"]
    )

    if set(manifest) != set(original_data):

        raise ValueError(
            "Manifest city names do not match."
        )

    if len(set(manifest.values())) != len(manifest):

        raise ValueError(
            "Duplicate manifest filenames."
        )

    reconstructed = {}

    for city_name, filename in manifest.items():

        if filename != create_city_filename(city_name):

            raise ValueError(
                f"Invalid manifest filename: "
                f"{filename}"
            )

        city_path = DETAILS_DIR / filename

        if city_path not in files:

            raise ValueError(
                f"Missing city file: {filename}"
            )

        reconstructed[city_name] = json.loads(
            files[city_path]
        )

    if reconstructed != original_data:

        raise ValueError(
            "Exported data does not match source."
        )

    catalog_js = files[CATALOG_FILE]

    prefix = "const cityTranslations = "

    if not (
        catalog_js.startswith(prefix)
        and catalog_js.endswith(";\n")
    ):

        raise ValueError(
            "Invalid catalog JavaScript."
        )

    catalog = json.loads(
        catalog_js[len(prefix):-2]
    )

    if catalog != build_catalog(original_data):

        raise ValueError(
            "Compact catalog verification failed."
        )

    print(
        f"[OK] City JSON records verified: "
        f"{len(reconstructed)}"
    )

    print("[OK] Manifest verified.")
    print("[OK] Compact catalog verified.")
    print("[PASSED] Export data matches source.")


# ========================================
# 15 — SAFE AUTOMATIC EXPORTER
# ========================================

def export_data(files, original_data):

    print("\n--- AUTOMATIC EXPORT ---")

    # Never overwrite canonical source files.

    protected = {
        SOURCE_FILE.resolve(),
        CITIES_FILE.resolve()
    }

    # Check every destination before writing.

    for path, content in files.items():

        if path.resolve() in protected:

            raise ValueError(
                f"Protected source file: {path.name}"
            )

        if not path.resolve().is_relative_to(
            DATA_DIR.resolve()
        ):

            raise ValueError(
                f"Invalid output path: {path}"
            )

        if path.is_symlink() or path.parent.is_symlink():

            raise ValueError(
                f"Symbolic link not allowed: {path}"
            )

        if path.exists():

            if not path.is_file():

                raise ValueError(
                    f"Invalid destination: {path}"
                )

            existing = path.read_text(
                encoding="utf-8"
            )

            if existing.strip() and existing != content:

                raise FileExistsError(
                    f"Existing output differs: {path}. "
                    "Review it before replacing."
                )

    # Stage and verify files before publishing.

    with tempfile.TemporaryDirectory(
        prefix="zubastik-",
        dir=DATA_DIR
    ) as temporary_directory:

        stage = Path(temporary_directory)

        staged_files = {}

        for index, (path, content) in enumerate(
            files.items()
        ):

            staged_path = stage / f"{index}.tmp"

            staged_path.write_text(
                content,
                encoding="utf-8",
                newline="\n"
            )

            staged_files[path] = staged_path

        staged_content = {
            path: staged_path.read_text(
                encoding="utf-8"
            )
            for path, staged_path in staged_files.items()
        }

        verify_export(
            staged_content,
            original_data
        )

        # Publish each verified file.

        for path, staged_path in staged_files.items():

            path.parent.mkdir(
                parents=True,
                exist_ok=True
            )

            staged_path.replace(path)

    # Read published files back from disk.

    exported_content = {
        path: path.read_text(encoding="utf-8")
        for path in files
    }

    verify_export(
        exported_content,
        original_data
    )

    print(f"[OK] Files exported: {len(files)}")
    print("[SAFE] Canonical sources unchanged.")


# ========================================
# 16 — MAIN ENGINE
# ========================================

def main():

    parser = argparse.ArgumentParser(
        description="Zubastik Data Engine 2.0"
    )

    parser.add_argument(
        "--export",
        action="store_true",
        help="Write verified translation files."
    )

    args = parser.parse_args()

    print("=" * 55)
    print("EXPLOREWORLD — ZUBASTIK DATA ENGINE 2.0")
    print("=" * 55)

    print(
        "[MODE] EXPORT"
        if args.export
        else "[MODE] DRY RUN"
    )

    try:

        translation_source = load_source(
            SOURCE_FILE
        )

        cities_source = load_source(
            CITIES_FILE
        )

        raw_translations = parse_source(
            translation_source,
            "cityTranslations",
            "object"
        )

        raw_cities = parse_source(
            cities_source,
            "cities",
            "array"
        )

        analyze_duplicates(raw_translations)

        translations = convert_to_dict(
            raw_translations,
            "cityTranslations"
        )

        cities = convert_to_dict(
            raw_cities,
            "cities",
            allow_identical=False
        )

        validate_data(translations)

        validate_city_ids(
            cities,
            translations
        )

        catalog = build_catalog(translations)

        catalog_js = build_catalog_js(catalog)

        print_optimization_report(catalog_js)

        manifest, details = build_city_details(
            translations
        )

        files = build_export_files(
            catalog_js,
            manifest,
            details
        )

        verify_export(
            files,
            translations
        )

        print(
            f"[INFO] Planned output files: "
            f"{len(files)}"
        )

        if args.export:

            export_data(
                files,
                translations
            )

        else:

            print("[SAFE] No files written.")

        print("\n[SUCCESS] Zubastik Data Engine completed.")
        print("=" * 55)

        return 0

    except (OSError, ValueError, TypeError) as error:

        print(f"\n[ERROR] {error}")
        print("[FAILED] Engine stopped.")

        if not args.export:

            print("[SAFE] No files written.")

        else:

            print(
                "[INFO] Check output files if "
                "export was interrupted."
            )

        return 1


if __name__ == "__main__":

    raise SystemExit(main())
