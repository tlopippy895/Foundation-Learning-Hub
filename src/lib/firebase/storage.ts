// Storage helper for lesson audio and teaching aid assets
export interface UploadResult {
  downloadUrl: string;
  path: string;
}

export async function getAssetUrl(assetPath: string): Promise<string> {
  if (assetPath.startsWith('http') || assetPath.startsWith('/')) {
    return assetPath;
  }
  return `/images/${assetPath}`;
}
