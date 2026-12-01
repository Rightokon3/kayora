const configuredApiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!configuredApiUrl) {
  throw new Error(
    "Missing EXPO_PUBLIC_API_URL. Set it in your .env file or build environment.",
  );
}

export const API_BASE_URL = `${configuredApiUrl.replace(/\/+$/, "")}/api`;
