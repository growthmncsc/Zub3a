import {Readable} from 'node:stream';
import app from '../../api/app.js';

export const config = {path: '/api/app'};

export default async function handler(request, context) {
  const url = new URL(request.url);
  const headers = Object.fromEntries(request.headers);
  headers.host = url.host;
  delete headers['x-vercel-forwarded-for'];
  const req = {
    url: url.pathname + url.search,
    method: request.method,
    headers,
    socket: {remoteAddress: context.ip},
    [Symbol.asyncIterator]: () => (request.body ? Readable.fromWeb(request.body) : Readable.from([]))[Symbol.asyncIterator](),
  };
  const responseHeaders = new Headers();
  let body;
  const res = {statusCode: 200, setHeader: (name, value) => responseHeaders.set(name, value), end: value => {body = value;}};
  await app(req, res);
  return new Response(body, {status: res.statusCode, headers: responseHeaders});
}
