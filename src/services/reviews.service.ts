import axios from "axios";
import type { AxiosResponseHeaders, RawAxiosResponseHeaders } from "axios";
import type { Review, WpReviewPost } from "@/types";
import { normalizeReview, sortReviews } from "./reviewData";
import { applyReviewPreview, isReviewPreviewActive } from "./reviewPreviewFixture";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const isHtmlResponse = (value: unknown): value is string => {
  if (typeof value !== "string") return false;
  const trimmed = value.trim().toLowerCase();
  return trimmed.startsWith("<!doctype html") || trimmed.startsWith("<html") || trimmed.includes("<body");
};

const getContentType = (
  headers?: RawAxiosResponseHeaders | AxiosResponseHeaders
): string => {
  const contentType = headers?.["content-type"];
  return Array.isArray(contentType) ? contentType.join(", ") : contentType || "";
};

const isNetlifyDevOrigin = (): boolean => {
  if (typeof window === "undefined") return false;
  return (
    window.location.hostname === "localhost" &&
    window.location.port === "8888"
  );
};

const isProductionOrigin = (): boolean => {
  if (typeof window === "undefined") return import.meta.env.PROD;
  return !["localhost", "127.0.0.1"].includes(window.location.hostname);
};

export const getReviewsEndpoints = (): string[] => {
  const endpoints: string[] = [];

  if (API_BASE_URL) {
    endpoints.push(`${API_BASE_URL.replace(/\/$/, "")}/api/reviews`);
  }

  if (isNetlifyDevOrigin() || isProductionOrigin()) {
    endpoints.push("/api/reviews", "/.netlify/functions/reviews");
  }

  return [...new Set(endpoints)];
};

export const fetchReviews = async (): Promise<Review[]> => {
  let lastError: unknown = null;
  const endpoints = getReviewsEndpoints();

  if (endpoints.length === 0) {
    const environmentHint =
      "Reviews are served by the Netlify function redirect in production and via `netlify dev` locally. " +
      "Plain `vite`/`vite preview` does not provide `/api/reviews` unless `VITE_API_URL` points to a real backend.";
    console.error("No valid review API endpoint is available for this environment.", {
      apiBaseUrl: API_BASE_URL || null,
      origin: typeof window !== "undefined" ? window.location.origin : null,
      hint: environmentHint,
    });
    throw new Error("No valid review API endpoint is configured.");
  }

  for (const endpoint of endpoints) {
    try {
      const response = await axios.get<WpReviewPost[] | { data?: WpReviewPost[]; reviews?: WpReviewPost[] } | string>(endpoint);

      const contentType = getContentType(response.headers);

      if (contentType.includes("text/html") || isHtmlResponse(response.data)) {
        const preview =
          typeof response.data === "string"
            ? response.data.slice(0, 160)
            : null;
        console.error("Reviews endpoint returned HTML instead of JSON.", {
          url: endpoint,
          contentType,
          preview,
          hint: "Use `netlify dev` for local Netlify Functions, or set `VITE_API_URL` to a backend that serves `/api/reviews`.",
        });
        continue;
      }

      const rawPosts = Array.isArray(response.data)
        ? response.data
        : Array.isArray(response.data?.data)
          ? response.data.data
          : Array.isArray(response.data?.reviews)
            ? response.data.reviews
            : null;

      if (!Array.isArray(rawPosts)) {
        console.error("Unexpected reviews response shape.", {
          url: endpoint,
          contentType,
          data: response.data,
        });
        continue;
      }

      // Text handling, field parsing and ordering live in ./reviewData (pure, unit-tested).
      const posts = isReviewPreviewActive() ? applyReviewPreview(rawPosts) : rawPosts;
      return sortReviews(posts.map(normalizeReview));
    } catch (error: unknown) {
      lastError = error;
      if (axios.isAxiosError(error)) {
        console.error("Error fetching reviews:", {
          message: error.message,
          status: error.response?.status,
          data: error.response?.data,
          url: endpoint,
        });
      } else {
        console.error("Unknown error fetching reviews:", error);
      }
    }
  }

  console.error("All review API endpoints failed.", { endpoints, lastError });
  throw new Error("Failed to fetch reviews.");
};
