export const requireRole =
  (roles: string[]) =>
  (resolver: any) =>
  (parent: any, args: any, ctx: any, info: any) => {
    if (!ctx.user || !roles.includes(ctx.user.role)) {
      throw new Error("Unauthorized");
    }
    return resolver(parent, args, ctx, info);
  };
