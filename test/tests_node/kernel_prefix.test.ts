import fs from 'node:fs';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import { XeusKernel } from '@xeus-runner/xeus-runner';

// Environment with xeus-lua installed, created by `npm run create_prefix`. The tests take only the
// kernel (kernel spec and binary) from it, as for a kernel that is built and installed locally.
const prefix = path.resolve(import.meta.dirname, '..', '.prefix');

// The dependencies of the kernel still come from packages, here those the installed xeus-lua
// package asks for.
function kernelDependencies(): string[] {
  const condaMeta = path.join(prefix, 'conda-meta');
  const file = fs.readdirSync(condaMeta).find((f) => /^xeus-lua-.*\.json$/.test(f))!;
  return JSON.parse(fs.readFileSync(path.join(condaMeta, file), 'utf8')).depends;
}

describe('Kernel from prefix', () => {
  let server: http.Server;
  let kernelPrefixUrl: string;
  const requested: string[] = [];

  beforeAll(async () => {
    server = http.createServer((req, res) => {
      requested.push(req.url!);
      fs.readFile(path.join(prefix, req.url!), (err, data) => {
        if (err) {
          res.writeHead(404).end();
        } else {
          res.writeHead(200).end(data);
        }
      });
    });
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    kernelPrefixUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  afterAll(() => {
    server.close();
  });

  it.each([false, true])('runs, worker: %s', async (worker) => {
    requested.length = 0;
    const kernel = new XeusKernel({
      type: { packageName: 'xeus-lua', specName: 'xlua', language: 'Lua' },
      kernelPrefixUrl,
      packages: kernelDependencies(),
      worker,
    });
    const executeReturn = await kernel.execute({ code: 'print("Hello from Lua!")' });
    const envLock = await kernel.envLock();
    kernel.dispose();

    expect(executeReturn.stdout).toBe('Hello from Lua!\n');
    expect(executeReturn.stderr).toBeUndefined();

    // The kernel comes from the prefix, not from a package.
    expect(requested).toContain('/share/jupyter/kernels/xlua/kernel.json');
    expect(requested).toContain('/bin/xlua.js');
    expect(requested).toContain('/bin/xlua.wasm');
    const packageNames = Object.values(envLock!.packages).map((pkg) => pkg.name);
    expect(packageNames).toContain('xeus');
    expect(packageNames).not.toContain('xeus-lua');
  });

  it('needs a spec name', async () => {
    const kernel = new XeusKernel({ type: 'lua', kernelPrefixUrl, packages: ['xeus'] });
    await expect(kernel.ready).rejects.toThrow(/specName/);
    kernel.dispose();
  });
});
