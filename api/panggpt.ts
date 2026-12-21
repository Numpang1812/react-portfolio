import type { IncomingMessage, ServerResponse } from 'node:http';
import { handlePangGPT } from '../server/panggpt.js';

interface VercelRequest extends IncomingMessage {
  body?: { message?: unknown; history?: unknown };
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const ip = process.env.VERCEL === '1'
    ? req.headers['x-vercel-forwarded-for']
    : req.socket.remoteAddress;

  return handlePangGPT(req, res, ip);
}
