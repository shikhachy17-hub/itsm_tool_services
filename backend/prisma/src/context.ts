import { APIGatewayProxyEvent } from 'aws-lambda';
import { verifyToken } from './utils/jwt';
import prisma from './prisma';


export interface Context {
prisma: typeof prisma;
user: { id: string; email: string } | null;
}


export const createContext = ({ req }: { req: any }): Context => {
const auth = req.headers.authorization || '';
if (auth.startsWith('Bearer ')) {
const token = auth.replace('Bearer ', '');
try {
const decoded = verifyToken(token) as any;
return { prisma, user: { id: decoded.id, email: decoded.email } };
} catch (e) {
return { prisma, user: null };
}
}
return { prisma, user: null };
};
