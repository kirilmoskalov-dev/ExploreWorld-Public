ExploreWorld flags: 28 missing PNG flags.
Existing us.png, es.png, nl.png are NOT touched.

Put download-flags.ps1 in your ExploreWorld project root.
Open PowerShell terminal there and run:
powershell -ExecutionPolicy Bypass -File .\download-flags.ps1

Requires Internet access. Downloads 28 PNG flags from flagcdn.com into images\flags.
It skips files that already exist.
FLAG_MAPPING.txt lists TypeScript country-to-file mappings; USA and United States both use us.png.
