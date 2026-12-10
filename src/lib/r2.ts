import crypto from "node:crypto";

export const R2_ENV_KEYS = [
  "R2_ENDPOINT",
  "R2_BUCKET",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "R2_PUBLIC_URL",
] as const;

export function isR2Configured(): boolean {
  return R2_ENV_KEYS.every((key) => Boolean(process.env[key]?.trim()));
}

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} is not configured`);
  return value;
}

function sha256Hex(value: Buffer | string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function hmacSha256(key: Buffer | string, value: string): Buffer {
  return crypto.createHmac("sha256", key).update(value).digest();
}

function urlJoin(base: string, ...parts: string[]): string {
  const cleanBase = base.replace(/\/+$/, "");
  const cleanParts = parts
    .map((part) => part.replace(/^\/+|\/+$/g, ""))
    .filter(Boolean);
  return [cleanBase, ...cleanParts].join("/");
}

export async function uploadToR2(input: {
  key: string;
  body: ArrayBuffer | Uint8Array | Buffer;
  contentType?: string;
  cacheControl?: string;
}): Promise<string> {
  const endpoint = requireEnv("R2_ENDPOINT");
  const bucket = requireEnv("R2_BUCKET");
  const accessKeyId = requireEnv("R2_ACCESS_KEY_ID");
  const secretAccessKey = requireEnv("R2_SECRET_ACCESS_KEY");
  const publicUrl = requireEnv("R2_PUBLIC_URL");

  const bodyBuffer = Buffer.isBuffer(input.body)
    ? input.body
    : Buffer.from(
        input.body instanceof ArrayBuffer
          ? new Uint8Array(input.body)
          : new Uint8Array(input.body.buffer, input.body.byteOffset, input.body.byteLength),
      );

  const host = new URL(endpoint).host;
  const canonicalUri = `/${bucket}/${input.key}`;
  const payloadHash = sha256Hex(bodyBuffer);

  const now = new Date();
  const amzDate = now
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
  const dateStamp = amzDate.slice(0, 8);
  const region = "auto";
  const service = "s3";

  const contentType = input.contentType || "application/octet-stream";
  const cacheControl = input.cacheControl || "public, max-age=31536000, immutable";

  const headers: Record<string, string> = {
    "content-type": contentType,
    "cache-control": cacheControl,
    host,
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": amzDate,
  };

  const canonicalHeaders = Object.keys(headers)
    .sort((a, b) => a.localeCompare(b))
    .map((name) => `${name}:${headers[name]}\n`)
    .join("");
  const signedHeaders = Object.keys(headers)
    .sort((a, b) => a.localeCompare(b))
    .join(";");

  const canonicalRequest = [
    "PUT",
    canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join("\n");

  const kDate = hmacSha256(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, "aws4_request");
  const signature = crypto
    .createHmac("sha256", kSigning)
    .update(stringToSign)
    .digest("hex");

  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const response = await fetch(`${endpoint}${canonicalUri}`, {
    method: "PUT",
    headers: {
      ...headers,
      "Content-Length": String(bodyBuffer.byteLength),
      Authorization: authorization,
    },
    body: bodyBuffer as unknown as BodyInit,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`R2 upload failed (${response.status}): ${text.slice(0, 300)}`);
  }

  return urlJoin(publicUrl, input.key);
}
