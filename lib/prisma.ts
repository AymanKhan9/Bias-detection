import { PrismaClient } from "@prisma/client";

const singleton = () => new PrismaClient();

declare global {
  // eslint-disable-next-line no-var
  var prisma: undefined | ReturnType<typeof singleton>;
}

const prisma = global.prisma ?? singleton();
if (process.env.NODE_ENV !== "production") global.prisma = prisma;

export default prisma;
