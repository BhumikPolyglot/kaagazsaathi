import { rateLimit } from "express-rate-limit";
import type { Request, Response } from "express";
import type { ApiResponse } from "@shared/schema";

export function createRateLimiter(options: {
  windowMs: number;
  max: number;
  enabled: boolean;
}) {
  return rateLimit({
    windowMs: options.windowMs,
    limit: options.max,
    standardHeaders: true,
    legacyHeaders: false,
    skip: () => !options.enabled,
    handler: (_req: Request, res: Response) => {
      const body: ApiResponse = {
        status: "error",
        code: "RATE_LIMITED",
        message: "Too many requests. Please wait a moment and try again.",
      };
      res.status(429).json(body);
    },
  });
}
