import { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";

export const runtime = "nodejs";

const require = createRequire(import.meta.url);

type HeicConvert = (options: {
  buffer: Buffer;
  format: "JPEG";
  quality: number;
}) => Promise<ArrayBuffer | Buffer | Uint8Array>;

type UploadKind = "image" | "video";

type DetectedUpload = {
  extension: string;
  kind: UploadKind;
  type: string;
  shouldConvertHeic?: boolean;
  shouldTranscodeVideo?: boolean;
};

function detectUpload(bytes: Buffer, expectedKind: UploadKind) {
  const signature = bytes.subarray(0, 12);
  const boxType = bytes.subarray(4, 12).toString("ascii").toLowerCase();
  const fileBrands = bytes.subarray(4, 64).toString("ascii").toLowerCase();

  if (signature[0] === 0xff && signature[1] === 0xd8 && signature[2] === 0xff) {
    if (expectedKind === "video") return { error: "Please choose a video file for the video upload." };

    return { extension: ".jpg", kind: "image", type: "image/jpeg" } satisfies DetectedUpload;
  }

  if (signature.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) {
    if (expectedKind === "video") return { error: "Please choose a video file for the video upload." };

    return { extension: ".png", kind: "image", type: "image/png" } satisfies DetectedUpload;
  }

  if (signature.subarray(0, 4).toString("ascii") === "RIFF" && bytes.subarray(8, 12).toString("ascii") === "WEBP") {
    if (expectedKind === "video") return { error: "Please choose a video file for the video upload." };

    return { extension: ".webp", kind: "image", type: "image/webp" } satisfies DetectedUpload;
  }

  if (signature.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]))) {
    if (expectedKind === "image") return { error: "Please choose an image file for the image upload." };

    return { extension: ".webm", kind: "video", type: "video/webm" } satisfies DetectedUpload;
  }

  if (boxType.startsWith("ftyp")) {
    const isHeicImage = /(heic|heif|heix|mif1|msf1)/.test(fileBrands);

    if (expectedKind === "image" && isHeicImage) {
      return { extension: ".jpg", kind: "image", type: "image/jpeg", shouldConvertHeic: true } satisfies DetectedUpload;
    }

    if (expectedKind === "image") return { error: "Please choose an image file for the image upload." };

    return { extension: ".mp4", kind: "video", type: "video/mp4", shouldTranscodeVideo: true } satisfies DetectedUpload;
  }

  return { error: "Unsupported file type. Use PNG, JPG, WEBP, HEIC, HEIF, MP4, WEBM, or MOV." };
}

async function convertHeicToJpeg(bytes: Buffer) {
  const convert = require("heic-convert") as HeicConvert;
  const converted = await convert({
    buffer: bytes,
    format: "JPEG",
    quality: 0.92,
  });

  return converted instanceof ArrayBuffer
    ? Buffer.from(converted)
    : Buffer.from(converted);
}

function runFfmpeg(args: string[]) {
  return new Promise<void>((resolve, reject) => {
    const ffmpeg = spawn("ffmpeg", args, { windowsHide: true });
    let stderr = "";

    ffmpeg.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    ffmpeg.on("error", reject);
    ffmpeg.on("close", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(stderr || `ffmpeg exited with code ${code}`));
    });
  });
}

async function transcodeVideoToMp4(bytes: Buffer) {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), "eva-upload-"));
  const inputPath = path.join(tempDir, "source-video");
  const outputPath = path.join(tempDir, "converted.mp4");

  try {
    await writeFile(inputPath, bytes);
    const videoCodec = process.platform === "win32" ? "h264_mf" : "libx264";

    await runFfmpeg([
      "-y",
      "-i",
      inputPath,
      "-c:v",
      videoCodec,
      "-b:v",
      "4500k",
      "-pix_fmt",
      "yuv420p",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-movflags",
      "+faststart",
      outputPath,
    ]);

    return await readFile(outputPath);
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}

export async function POST(request: Request) {
  try {
    if (!request.headers.get("content-type")?.includes("multipart/form-data")) {
      return Response.json({ error: "Missing upload file." }, { status: 400 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return Response.json({ error: "Missing upload file." }, { status: 400 });
    }

    if (file.size === 0) {
      return Response.json({ error: "Uploaded file is empty." }, { status: 400 });
    }

    const expectedKind = formData.get("kind") === "video" ? "video" : "image";
    const bytes = Buffer.from(await file.arrayBuffer());
    const upload = detectUpload(bytes, expectedKind);
    if ("error" in upload) {
      return Response.json({ error: upload.error }, { status: 400 });
    }

    const uploadBytes = upload.shouldConvertHeic
      ? await convertHeicToJpeg(bytes)
      : upload.shouldTranscodeVideo
        ? await transcodeVideoToMp4(bytes)
        : bytes;

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });

    const filename = `${Date.now()}-${randomUUID()}${upload.extension}`;
    await writeFile(path.join(uploadDir, filename), uploadBytes);

    return Response.json({
      url: `/uploads/${filename}`,
      type: upload.type,
      size: uploadBytes.length,
    });
  } catch (error) {
    if (error instanceof Error && error.message.toLowerCase().includes("ffmpeg")) {
      return Response.json({ error: "Video conversion failed. Please upload an MP4 video encoded as H.264." }, { status: 400 });
    }

    return Response.json({ error: "Upload failed. Please try again." }, { status: 500 });
  }
}
