import type { UserType } from "./userTypes.ts";

declare global {
  namespace Express {
    interface Request {
      user?: UserType | null;
    }
  }
}