/**
 * Normalizes a single raw ship object from the chaotic API into a clean, consistent format.
 * Handles: inconsistent key names (camelCase/snake_case/PascalCase),
 * mixed data types, missing fields, and deeply nested attributes.
 */

/**
 * Safely extracts a value from an object trying multiple possible key names.
 */
function extractField(obj, keys, fallback = null) {
  for (const key of keys) {
    if (obj[key] !== undefined && obj[key] !== null) {
      return obj[key];
    }
  }
  return fallback;
}

/**
 * Parses a numeric value from various messy formats:
 * - "1,200,000" -> 1200000
 * - "$75,000 credits" -> 75000
 * - "150 souls" -> 150
 * - "5000 tons" -> 5000
 * - "100M" -> 100000000
 * - "Unknown", "Priceless", "N/A" -> null
 * - Already a number -> return as-is
 */
function parseNumericValue(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === 'number') return value;
  if (typeof value !== 'string') return null;

  const cleaned = value.trim();

  // Handle known non-numeric strings
  const nonNumeric = ['unknown', 'priceless', 'n/a', 'variable', 'infinite', 'salvaged', 'national budget'];
  if (nonNumeric.includes(cleaned.toLowerCase())) return null;

  // Handle "100M" shorthand
  const millionMatch = cleaned.match(/^[\$]?(\d+(?:\.\d+)?)M$/i);
  if (millionMatch) return parseFloat(millionMatch[1]) * 1_000_000;

  // Handle "100B" shorthand
  const billionMatch = cleaned.match(/^[\$]?(\d+(?:\.\d+)?)B$/i);
  if (billionMatch) return parseFloat(billionMatch[1]) * 1_000_000_000;

  // Strip currency symbols, commas, and trailing text (credits, souls, tons, Woolongs, etc.)
  const numericStr = cleaned
    .replace(/^\$/, '')
    .replace(/,/g, '')
    .match(/^[\d.]+/);

  if (numericStr) {
    const parsed = parseFloat(numericStr[0]);
    return isNaN(parsed) ? null : parsed;
  }

  return null;
}

/**
 * Extracts the core_type from deeply nested and inconsistent technical_specs.
 * Handles: technical_specs.engine_data.core_type, null specs, missing fields.
 */
function extractCoreType(obj) {
  const specs = obj?.technical_specs ?? obj?.technicalSpecs ?? obj?.tech_specs ?? null;
  if (!specs || typeof specs !== 'object') return null;

  const engineData = specs?.engine_data ?? specs?.engineData ?? specs?.engine ?? null;
  if (!engineData || typeof engineData !== 'object') return null;

  const coreType = engineData?.core_type ?? engineData?.coreType ?? null;
  if (typeof coreType !== 'string') return null;

  return coreType.toLowerCase().trim() || null;
}

/**
 * Normalizes a status field from various naming conventions.
 */
function normalizeStatus(value) {
  if (!value || typeof value !== 'string') return 'Unknown';
  return value.trim();
}

/**
 * Main normalization function: takes one messy ship object, returns a clean one.
 */
export function normalizeShip(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const name = extractField(raw, ['shipName', 'ship_name', 'ShipName', 'name', 'Name'], 'Unknown Ship');
  const shipClass = extractField(raw, ['ship_class', 'shipClass', 'ShipClass', 'class', 'Class'], 'Unknown');
  const rawPrice = extractField(raw, ['price', 'Price', 'cost', 'Cost']);
  const rawCapacity = extractField(raw, ['capacity', 'Capacity', 'max_passengers', 'maxPassengers', 'Max_Passengers']);
  const rawDate = extractField(raw, ['manufactureDate', 'manufactured_at', 'DateOfBuild', 'manufacture_date', 'date_of_build']);
  const status = normalizeStatus(extractField(raw, ['status', 'Status', 'ship_status', 'shipStatus', 'Condition', 'condition']));

  const price = parseNumericValue(rawPrice);
  const capacity = parseNumericValue(rawCapacity);
  const coreType = extractCoreType(raw);

  return {
    name: typeof name === 'string' ? name.trim() : 'Unknown Ship',
    shipClass: typeof shipClass === 'string' ? shipClass.trim() : 'Unknown',
    price,
    priceDisplay: formatPrice(price, rawPrice),
    capacity,
    capacityDisplay: formatCapacity(capacity, rawCapacity),
    manufactureDate: rawDate ?? null,
    status,
    coreType,
    isCriticalAlert: capacity !== null && capacity > 100 && coreType === 'plasma',
  };
}

/**
 * Formats price for display.
 */
function formatPrice(parsed, raw) {
  if (parsed === null) {
    if (typeof raw === 'string') return raw;
    return 'N/A';
  }
  if (parsed >= 1_000_000_000) return `${(parsed / 1_000_000_000).toFixed(1)}B credits`;
  if (parsed >= 1_000_000) return `${(parsed / 1_000_000).toFixed(1)}M credits`;
  if (parsed >= 1_000) return `${(parsed / 1_000).toFixed(0)}K credits`;
  return `${parsed.toLocaleString()} credits`;
}

/**
 * Formats capacity for display.
 */
function formatCapacity(parsed, raw) {
  if (parsed === null) {
    if (typeof raw === 'string') return raw;
    return 'N/A';
  }
  return parsed.toLocaleString();
}

/**
 * Normalizes an entire array of raw ship data.
 */
export function normalizeShips(rawShips) {
  if (!Array.isArray(rawShips)) return [];
  return rawShips
    .map(normalizeShip)
    .filter(Boolean);
}
