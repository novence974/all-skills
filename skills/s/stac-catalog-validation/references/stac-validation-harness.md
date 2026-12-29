# Offline STAC Subset Validation Harness

A self-contained Python `pytest` module for **partial offline validation** of STAC `1.0.0` and `1.1.0` Catalogs, Collections, and Items, with no network access or cloned schema repositories. Where full official STAC/GeoJSON/extension `$ref` schemas are unavailable offline, it uses minimal Draft-07 subset schemas plus explicit geometry, temporal, extent, and URI-confinement checks. A run of this harness is never full official specification compliance: subset and extension results are labelled under `partial_checks`, and anything not fetched or not verified offline under `unverified_remote_resources`.

## Run it

Copy the module in [stac-validation-harness-code.py](stac-validation-harness-code.py) to `test_stac_validation.py` and run `pytest -W error -v test_stac_validation.py`. Requires Python 3.10+, `jsonschema`, and `pytest`.

## Entry point and report

`validate_stac_document(doc_path, catalog_root, parent_collection=None)` returns a `ValidationReport` with four lists: `spec_violations`, `consistency_findings`, `partial_checks`, and `unverified_remote_resources`. Keep the four categories separate when reporting.

The caller must supply a trusted `catalog_root`. Before reading anything, the harness resolves `doc_path` and `catalog_root` and enforces the same containment (`is_relative_to`) and regular-file (`is_file()`) checks on the top-level document as on local `links` and `assets`: a document outside the root is refused before reading (reported unverified, even if its contents are malformed), and a directory or missing path is a spec violation. Untrusted document and linked fields are validated defensively — malformed linked data (including a pre-loaded `parent_collection`) yields structured findings, not exceptions.

Early exits, in order: unresolvable path, not a regular file, malformed JSON / unreadable / non-object root, and unsupported or missing `type` (only `Catalog`, `Collection`, `Feature`; unhashable values such as `[]` are handled) are spec violations; a document outside the root (checked before the regular-file test) and an unsupported `stac_version` (anything but `1.0.0`/`1.1.0`, subset schema skipped, never substituted with another version's schema) are reported unverified instead. Every validated document gets a `partial_checks` note recording that the full `$ref` schema, antimeridian wrapping, 3D geometry vertex bounds, and link-graph traversal are incomplete offline.

## Subset schemas

Draft-07 subset schemas (distinct from the complete official schemas), checked with `Draft7Validator`; errors are sorted by path and reported as spec violations.

- Link: required non-empty `href` and `rel`; optional string `type`, `title`.
- Asset: required non-empty `href`; optional `type`, `title`, `roles` (array of strings).
- Catalog: required `type: Catalog`, `stac_version`, non-empty `id`, `description`, `links`; optional `stac_extensions`, `title`.
- Collection: required `type: Collection`, `stac_version`, `id`, `description`, non-empty `license`, `extent`, `links`. `extent.spatial.bbox` is a non-empty array of 4–6-number arrays; `extent.temporal.interval` is a non-empty array of `[string|null, string|null]` pairs. Optional `stac_extensions`, `assets`.
- Item: required `type: Feature`, `stac_version`, `id`, `geometry` (null, or an object whose `type` is a valid geometry type), `properties` (required `datetime`, string or null; optional `start_datetime`/`end_datetime`), `links`, `assets`. Optional `stac_extensions`, non-empty `collection`, `bbox` of 4–6 numbers.

## Geometry, bbox, and temporal checks (Items)

Valid geometry types are `Point`, `MultiPoint`, `LineString`, `MultiLineString`, `Polygon`, and `MultiPolygon` — `GeometryCollection` and anything else are spec violations. Positions are lists of 2–3 finite numbers (booleans and values that overflow a finite float, such as `10**400` or `inf`, are rejected). `MultiPoint` needs at least one position, lines at least two, polygon rings at least four positions and closed (first and last positions equal in x/y); any empty or malformed part invalidates the geometry.

The explicit `bbox` check requires exactly 4 or 6 finite numeric entries — stricter than the subset schema's 4–6 — and the 6-entry form reads min/max x/y from positions 0, 1, 3, 4. `miny > maxy`, 3D `minz > maxz`, longitude outside [-180, 180], or latitude outside [-90, 90] are spec violations; antimeridian `minx > maxx` is not itself an error. Geometry non-null with no `bbox` is a spec violation; geometry null with a `bbox` is prohibited in 1.1.0 (spec violation) and a consistency finding in 1.0.0. Geometry points outside the `bbox` (tolerance `1e-6`) are a consistency finding; for an antimeridian-crossing bbox that containment check is skipped and recorded under `partial_checks`.

Timestamps must parse in one of four RFC 3339 forms: seconds required, fractional seconds optional, ending in `Z` or a numeric offset (a timestamp with no zone does not parse). Invalid `datetime`/`start_datetime`/`end_datetime` (including calendar-invalid dates such as `2026-02-30`), `datetime: null` without a valid start or a valid end, and start after end are spec violations. Temporal intervals — Collection `extent.temporal.interval` and linked parent intervals alike — must be 2-item `[start, end]` arrays: `null` is a legitimate open bound (`[null, end]`, `[start, null]`, `[null, null]` all pass), a non-null unparseable endpoint is an invalid-endpoint spec violation (never treated as an open bound), and start after end is an inverted-interval spec violation.

## Extensions (partial only)

Extension checks run only for Items whose `properties` is an object; `stac_extensions` on Catalogs and Collections is schema-checked as an array of strings and otherwise ignored. For Items, only two Projection extension URIs (`https://stac-extensions.github.io/projection/v2.0.0/schema.json` and `.../v1.1.0/schema.json`) get a field check, recorded under `partial_checks`: v2.0.0 requires one of `proj:code`, `proj:wkt2`, `proj:projjson` in `properties`; v1.1.0 requires one of `proj:epsg`, `proj:wkt2`, `proj:projjson`. A present `proj:code` must be an `AUTHORITY:CODE` string (an integer such as `4326` fails). Any other extension URI is unverified offline; a non-string or empty extension entry is a spec violation.

## Links, assets, and URI confinement

Only links with `rel` in {`child`, `item`, `collection`, `parent`, `root`} and all asset `href`s are checked (non-dict links/assets and non-string `rel` are skipped here, though the schema still flags them). `check_href` classifies each href:

- Empty/non-string href or malformed URI (`urlsplit` `ValueError`, e.g. `https://[`) — spec violation.
- Remote schemes `http`, `https`, `s3`, `gs`, `az` — unverified, never fetched offline.
- `file://` with a non-local host (netloc other than empty or `localhost`), unknown schemes such as `ftp`, and network-path references — unverified. Local `file://` paths are decoded with `url2pathname(unquote(...))`; relative hrefs are `unquote`d (so `%20` works) and resolved under the document's directory.
- A resolved local target outside `catalog_root` — unverified; a target inside the root that is not an existing file — consistency finding ("local file not found"); invalid OS path characters (e.g. a null byte) — spec violation.

## Parent Collection consistency

When `parent_collection` is supplied for an Item: a non-dict parent, missing/invalid `id`, non-object `extent`/`extent.temporal`/`extent.spatial`, or a missing/empty/non-array `extent.temporal.interval` or `extent.spatial.bbox` are spec violations; `item.collection` not matching the parent `id`, or a missing `rel: collection` link, are consistency findings. When both effective bounds are known (start/end, each falling back to `datetime`), the Item's span must fall inside at least one valid parent temporal interval (null bounds open); when the Item has a parseable `bbox`, it must fall inside at least one valid parent spatial bbox (plain min/max comparison, no antimeridian handling). Falling outside is a consistency finding, and if every parent interval/bbox is invalid the finding is that containment cannot be verified against the invalid extent.

## Embedded tests

The module carries 10 tests covering: a valid 1.1.0 Collection and Item with a `%20`-encoded local asset, a local `file://` asset, and one remote asset (0 spec violations, 0 consistency findings, partial Projection note, exactly 1 unverified resource); malformed JSON, non-object root, `properties: null`, bogus geometry, and null-datetime temporal violations; Item span/bbox outside the parent Collection, wrong collection id, missing collection link, missing local asset, root-escaping link, and `ftp` scheme; inverted Collection interval and unsupported version `0.9.0`; valid Catalog, unclosed polygon, integer `proj:code`, non-local `file://` host, and 1.1.0 null-geometry-with-bbox; unhashable `type`, malformed extension entry and URI, and `GeometryCollection`; malformed linked data (non-string `rel`, null-byte href, malformed parent extent shapes) returning findings without raising; open null interval bounds versus invalid endpoints; top-level document containment and regular-file checks; and finite-float coordinate numbers.

## Detail Files

- `~/workspace/custom-skills/stac-catalog-validation/references/stac-validation-harness-code.py` — the complete harness module (subset schemas, helpers, `validate_stac_document`, parent-Collection checks, and all 10 embedded tests). Open it with `muse.read` when you need to run, copy, adapt, or check exact behaviour or message strings; this document alone is enough to decide scope and interpret a report.
