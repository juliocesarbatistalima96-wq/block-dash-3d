// Servidor estático local para abrir o jogo por http:// em vez de file://.
//
// Motivo: o embed do YouTube recusa play quando a página vem por file://
// (referrer vazio -> erro 153, "invalid or missing HTTP Referer header").
// Servindo daqui, o origin passa a ser http://127.0.0.1:<porta> e o player
// funciona normalmente. Sem dependências: só módulos nativos do Node.
//
// Uso:
//   node scripts/serve-dist.mjs                 # serve ./dist em 5173 e abre o navegador
//   node scripts/serve-dist.mjs --port 8080     # outra porta
//   node scripts/serve-dist.mjs --no-open       # não abre o navegador
//   node scripts/serve-dist.mjs --dir .         # serve outra pasta
//   node scripts/serve-dist.mjs --verbose       # loga cada requisição com tempo e bytes

import http from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';

const MIME = new Map(Object.entries({
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.woff2': 'font/woff2',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.hdr': 'application/octet-stream',
  '.txt': 'text/plain; charset=utf-8'
}));

function parseArgs(argv) {
  const opts = { port: 5173, host: '127.0.0.1', dir: 'dist', open: true, verbose: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => {
      const value = argv[++i];
      if (value === undefined) {
        console.error(`servir: ${arg} precisa de um valor`);
        process.exit(2);
      }
      return value;
    };
    switch (arg) {
      case '--port':
      case '-p': {
        const port = Number(next());
        if (!Number.isInteger(port) || port < 1 || port > 65535) {
          console.error('servir: --port precisa ser inteiro entre 1 e 65535');
          process.exit(2);
        }
        opts.port = port;
        break;
      }
      case '--host':
        opts.host = next();
        break;
      case '--dir':
        opts.dir = next();
        break;
      case '--no-open':
        opts.open = false;
        break;
      case '--verbose':
      case '-v':
        opts.verbose = true;
        break;
      case '--help':
      case '-h':
        console.log(
          [
            'servir — servidor estático do BLOCK DASH 3D',
            '',
            '  --port, -p <n>   porta de escuta (padrão 5173)',
            '  --host <ip>      interface (padrão 127.0.0.1; use 0.0.0.0 para LAN)',
            '  --dir <pasta>    pasta servida (padrão dist)',
            '  --no-open        não abre o navegador',
            '  --verbose, -v    loga cada requisição',
            '  --help, -h       esta ajuda',
            '',
            'Exit codes: 0 normal, 1 falha de I/O, 2 argumento inválido.'
          ].join('\n')
        );
        process.exit(0);
      // eslint-disable-next-line no-fallthrough
      default:
        console.error(`servir: argumento desconhecido: ${arg}`);
        process.exit(2);
    }
  }
  return opts;
}

const opts = parseArgs(process.argv.slice(2));
const root = path.resolve(process.cwd(), opts.dir);

try {
  const info = await stat(root);
  if (!info.isDirectory()) throw new Error('não é diretório');
  await stat(path.join(root, 'index.html'));
} catch (error) {
  console.error(`servir: pasta inválida ou sem index.html: ${root} (${error.message})`);
  process.exit(1);
}

function safeJoin(base, requestUrl) {
  // Normaliza e rejeita traversal: o alvo precisa continuar dentro de base.
  const decoded = decodeURIComponent(requestUrl.split('?')[0].split('#')[0]);
  const target = path.resolve(base, '.' + path.posix.normalize('/' + decoded));
  if (target !== base && !target.startsWith(base + path.sep)) return null;
  return target;
}

function sendText(response, code, text) {
  response.writeHead(code, {
    'content-type': 'text/plain; charset=utf-8',
    'content-length': Buffer.byteLength(text),
    'cache-control': 'no-store'
  });
  response.end(text);
}

const server = http.createServer(async (request, response) => {
  const started = process.hrtime.bigint();
  const method = request.method || 'GET';
  const urlPath = request.url || '/';

  const finish = (code, bytes) => {
    if (!opts.verbose) return;
    const ms = Number(process.hrtime.bigint() - started) / 1e6;
    console.log(`${method} ${urlPath} -> ${code} ${bytes}b ${ms.toFixed(1)}ms`);
  };

  if (method !== 'GET' && method !== 'HEAD') {
    response.setHeader('allow', 'GET, HEAD');
    sendText(response, 405, '405 method not allowed');
    return finish(405, 0);
  }

  let filePath = safeJoin(root, urlPath);
  if (!filePath) {
    sendText(response, 403, '403 forbidden');
    return finish(403, 0);
  }

  let info = null;
  try {
    info = await stat(filePath);
    if (info.isDirectory()) {
      filePath = path.join(filePath, 'index.html');
      info = await stat(filePath);
    }
  } catch {
    sendText(response, 404, `404 ${urlPath}`);
    return finish(404, 0);
  }

  const type = MIME.get(path.extname(filePath).toLowerCase()) || 'application/octet-stream';
  const headers = {
    'content-type': type,
    'content-length': info.size,
    // Sem cache: rebuild gera hash novo, mas o index.html precisa vir sempre fresco.
    'cache-control': type.startsWith('text/html') ? 'no-store' : 'no-cache'
  };

  if (method === 'HEAD') {
    response.writeHead(200, headers);
    response.end();
    return finish(200, 0);
  }

  response.writeHead(200, headers);
  const stream = createReadStream(filePath);
  stream.on('error', () => {
    response.destroy();
    finish(500, 0);
  });
  stream.on('end', () => finish(200, info.size));
  stream.pipe(response);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`servir: porta ${opts.port} ocupada — use --port com outro valor`);
  } else {
    console.error(`servir: falha no servidor: ${error.message}`);
  }
  process.exit(1);
});

const url = `http://${opts.host === '0.0.0.0' ? '127.0.0.1' : opts.host}:${opts.port}/index.html`;

server.listen(opts.port, opts.host, () => {
  console.log(`servir: ${root}`);
  console.log(`servir: ${url}   (ctrl+c encerra)`);
  if (!opts.open) return;
  // `start` do cmd resolve o navegador padrão sem bloquear o processo.
  const opener = spawn('cmd', ['/c', 'start', '""', url], { stdio: 'ignore', windowsHide: true });
  opener.on('error', (error) => console.error(`servir: não abri o navegador: ${error.message}`));
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
    // Conexões keep-alive podem segurar o close: sai mesmo assim após 500ms.
    setTimeout(() => process.exit(0), 500).unref();
  });
}
