import { Request, Response } from "express";
import { z } from "zod";
import {
  registerUser,
  loginUser,
  getUserById,
} from "../services/auth.service";

const MAX_BCRYPT_PASSWORD_BYTES = 72;

const isWithinBcryptByteLimit = (password: string): boolean =>
  Buffer.byteLength(password, "utf8") <= MAX_BCRYPT_PASSWORD_BYTES;


const registerSchema = z.object({
  name: z.string().trim().min(3).max(30),
  email: z.string().trim().email(),
  password: z.string().min(8, "Password must be at least 8 characters").refine(isWithinBcryptByteLimit, `Password must not exceed ${MAX_BCRYPT_PASSWORD_BYTES} bytes when encoded in UTF-8`),
});

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1, "Password is required").refine(isWithinBcryptByteLimit, `Password must not exceed ${MAX_BCRYPT_PASSWORD_BYTES} bytes when encoded in UTF-8`),
});

export const register = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = registerSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "Invalid registration details",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  const user = await registerUser(validation.data);

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    data: { user },
  });
};

export const login = async (
  req: Request,
  res: Response
): Promise<void> => {
  const validation = loginSchema.safeParse(req.body);

  if (!validation.success) {
    res.status(400).json({
      success: false,
      message: "Invalid login details",
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
    return;
  }

  const result = await loginUser(validation.data);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: result,
  });
};

export const getCurrentUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  if (!req.user) {
    res.status(401).json({
      success: false,
      message: "Authentication required",
    });
    return;
  }

  const user = await getUserById(req.user.id);

  res.status(200).json({
    success: true,
    data: { user },
  });
};