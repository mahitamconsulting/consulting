function slugifyPart(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Generates a unique car slug in the format `<car-name>-<model>-<count>`,
 * where `count` increments independently per car model (starting at 1).
 */
async function generateCarSlug(CarModel, { name, model, excludeId = null }) {
  const cleanModel = String(model || '').trim();
  const namePart = slugifyPart(name) || 'car';
  const modelPart = slugifyPart(cleanModel) || 'model';

  const modelFilter = cleanModel
    ? { model: new RegExp(`^${escapeRegex(cleanModel)}$`, 'i') }
    : { model: '' };

  if (excludeId) {
    modelFilter._id = { $ne: excludeId };
  }

  const existingOfModel = await CarModel.find(modelFilter)
    .select('modelCount slug')
    .lean();

  let maxCount = 0;
  for (const doc of existingOfModel) {
    if (typeof doc.modelCount === 'number' && doc.modelCount > maxCount) {
      maxCount = doc.modelCount;
    } else if (doc.slug) {
      const m = String(doc.slug).match(/-(\d+)$/);
      if (m) {
        const parsed = Number(m[1]);
        if (parsed > maxCount) maxCount = parsed;
      }
    }
  }

  // Ensure count is at least existing count + 1, and never collides with existing slugs
  let nextCount = Math.max(maxCount, existingOfModel.length) + 1;
  let candidate = `${namePart}-${modelPart}-${nextCount}`;

  // Guarantee uniqueness even if legacy records overlap
  while (await CarModel.exists({ slug: candidate, ...(excludeId ? { _id: { $ne: excludeId } } : {}) })) {
    nextCount += 1;
    candidate = `${namePart}-${modelPart}-${nextCount}`;
  }

  return {
    slug: candidate,
    modelCount: nextCount,
  };
}

module.exports = {
  slugifyPart,
  generateCarSlug,
};
