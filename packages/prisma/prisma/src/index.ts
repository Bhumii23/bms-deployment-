// import { PrismaClient } from '@prisma/client';

// export const Client=new PrismaClient();

// ...existing code...
import pkg from '@prisma/client';
const { PrismaClient } = (pkg as any);
export const Client = new PrismaClient();
// ...existing code...
