import jwt = require("../utils/jwt");

export const context = async ({ req }: any) => {
  const token = req.headers.authorization?.replace("Bearer ", "");

  if (!token) return { user: null };

  try {
    const decoded: any = jwt.verifyToken(token);
    return { user: decoded };
  } catch {
    return { user: null };
  }
};
