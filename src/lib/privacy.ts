export function publicListing<T extends Record<string, unknown>>(listing: T) {
  const safe = { ...listing } as Record<string, unknown>;
  delete safe.serialNumber;
  delete safe.serialNormalized;
  delete safe.nidLast4;
  delete safe.nidNumberEncrypted;
  delete safe.nidPhotoKey;
  delete safe.phone;
  delete safe.exactAddress;
  delete safe.ownerPhone;
  return safe;
}
