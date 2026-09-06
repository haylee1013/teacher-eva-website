import { createHash } from "node:crypto";

export const runtime = "nodejs";

function getCloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  const folder = process.env.CLOUDINARY_UPLOAD_FOLDER || "teacher-eva";
  const missing = [
    ["CLOUDINARY_CLOUD_NAME", cloudName],
    ["CLOUDINARY_API_KEY", apiKey],
    ["CLOUDINARY_API_SECRET", apiSecret],
  ]
    .filter(([, value]) => !value)
    .map(([key]) => key);

  return { apiKey, apiSecret, cloudName, folder, missing };
}

function signCloudinaryParams(params: Record<string, string>, apiSecret: string) {
  const sortedParams = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  return createHash("sha1").update(`${sortedParams}${apiSecret}`).digest("hex");
}

export async function GET() {
  const { folder, missing } = getCloudinaryConfig();

  return Response.json({
    enabled: missing.length === 0,
    folder,
    missing,
  });
}

export async function POST() {
  const { apiKey, apiSecret, cloudName, folder, missing } = getCloudinaryConfig();

  if (missing.length > 0 || !cloudName || !apiKey || !apiSecret) {
    return Response.json({ enabled: false, missing });
  }

  const timestamp = Math.round(Date.now() / 1000).toString();
  const paramsToSign = {
    folder,
    timestamp,
  };

  return Response.json({
    enabled: true,
    apiKey,
    cloudName,
    folder,
    signature: signCloudinaryParams(paramsToSign, apiSecret),
    timestamp,
    uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`,
  });
}
