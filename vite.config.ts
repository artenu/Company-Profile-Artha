import { existsSync } from 'node:fs';
import net from 'node:net';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const DEFAULT_PORT = 5173;
const HOST = '127.0.0.1';

/** Cek apakah port bisa dipakai di satu alamat tertentu. */
function canListen(port: number, host: string): Promise<boolean> {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.unref();
    server.once('error', (err: NodeJS.ErrnoException) => {
      // Alamat tidak tersedia di mesin ini (mis. IPv6 mati) -> bukan bentrok.
      resolve(err.code === 'EADDRNOTAVAIL' || err.code === 'EAFNOSUPPORT');
    });
    server.listen({ port, host, exclusive: true }, () => {
      server.close(() => resolve(true));
    });
  });
}

/** Port dianggap kosong hanya jika bebas di IPv4 & IPv6 (loopback dan semua interface). */
async function isPortFree(port: number): Promise<boolean> {
  for (const host of ['127.0.0.1', '0.0.0.0', '::1', '::']) {
    if (!(await canListen(port, host))) return false;
  }
  return true;
}

async function findFreePort(start: number, maxTries = 50): Promise<number> {
  for (let port = start; port < start + maxTries; port++) {
    if (await isPortFree(port)) return port;
  }
  throw new Error(`Tidak ada port kosong di rentang ${start}-${start + maxTries - 1}`);
}

/** Build tanpa artikel Insight akan menghasilkan situs tanpa artikel: hentikan build-nya. */
function requireNews(): Plugin {
  return {
    name: 'require-news',
    apply: 'build',
    buildStart() {
      if (!existsSync(fileURLToPath(new URL('./src/content/news/articles.json', import.meta.url)))) {
        this.error('src/content/news/articles.json belum ada: jalankan `npm run news:pull` dulu (CMS harus bisa diakses).');
      }
    },
  };
}

export default defineConfig(async ({ command }) => {
  const preferred = Number(process.env.PORT) || DEFAULT_PORT;
  const port = command === 'serve' ? await findFreePort(preferred) : preferred;

  return {
    plugins: [react(), requireNews()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      host: HOST,
      port,
      strictPort: true, // port sudah dipastikan kosong, jangan biarkan Vite menebak lagi
    },
    preview: {
      host: HOST,
      port,
      strictPort: true,
    },
  };
});
