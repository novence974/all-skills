# Local and Remote Debugging — Code Samples

Detail for `resources/implementation-playbook.md` §§1–2, 10. Adapt names/paths to the project and test before relying on a sample; several patterns rely on helpers you must implement (noted inline).

## VS Code `.vscode/launch.json`

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug Node.js App", "type": "node", "request": "launch",
      "runtimeExecutable": "node",
      "runtimeArgs": ["--inspect-brk", "--enable-source-maps"],
      "program": "${workspaceFolder}/src/index.js",
      "env": {"NODE_ENV": "development", "DEBUG": "*",
              "NODE_OPTIONS": "--max-old-space-size=4096"},
      "sourceMaps": true,
      "resolveSourceMapLocations": ["${workspaceFolder}/**", "!**/node_modules/**"],
      "skipFiles": ["<node_internals>/**", "node_modules/**"],
      "console": "integratedTerminal", "outputCapture": "std"
    },
    {
      "name": "Debug TypeScript", "type": "node", "request": "launch",
      "program": "${workspaceFolder}/src/index.ts",
      "preLaunchTask": "tsc: build - tsconfig.json",
      "outFiles": ["${workspaceFolder}/dist/**/*.js"],
      "sourceMaps": true, "smartStep": true,
      "internalConsoleOptions": "openOnSessionStart"
    },
    {
      "name": "Debug Jest Tests", "type": "node", "request": "launch",
      "program": "${workspaceFolder}/node_modules/.bin/jest",
      "args": ["--runInBand", "--no-cache", "--watchAll=false", "--detectOpenHandles"],
      "console": "integratedTerminal", "internalConsoleOptions": "neverOpen",
      "env": {"NODE_ENV": "test"}
    },
    {
      "name": "Attach to Process", "type": "node", "request": "attach",
      "processId": "${command:PickProcess}", "protocol": "inspector",
      "restart": true, "sourceMaps": true
    }
  ],
  "compounds": [
    {"name": "Full Stack Debug",
     "configurations": ["Debug Backend", "Debug Frontend"], "stopAll": true}
  ]
}
```

The compound references `Debug Backend`/`Debug Frontend` — add those configurations or rename to ones that exist. Two launch entries need project-specific adjustment: Node cannot run a `.ts` program directly (point `program` at the compiled `dist/` output or add a TypeScript loader), and Jest should be launched via its JS entry (`node_modules/jest/bin/jest.js`), not the `.bin` shim.

## Chrome DevTools helpers (`debug-helpers.js`, development only)

Expose a `window.DEBUG` namespace: `store()` → `window.__REDUX_STORE__`, `router()` → `window.__ROUTER__`, `components` as a `Map`, `measureRender(name)` returning a finisher that does `performance.mark`/`measure` for `<name>-start`/`<name>-end`, and `heapSnapshot()` using `performance.measureUserAgentSpecificMemory()` when that function exists (it also requires cross-origin isolation), shown with `console.table`.

Styled console: wrap `error`/`warn`/`info`/`debug`/`trace` with colours (`#ff0000`, `#ff9800`, `#2196f3`, `#4caf50`, `#9c27b0`, bold) and an ISO-timestamp prefix via `%c[...] LEVEL:`. Gate on your bundler's development flag, not `process.env.NODE_ENV` in browser code, and define any performance-marker setup you call. React: in development, extend `window.__REACT_DEVTOOLS_GLOBAL_HOOK__` with an `onCommitFiberRoot(id, root)` that logs commits — preserve any existing hook properties instead of replacing the hook.

## Remote debug server

Security invariants (non-negotiable): bind inspector and WebSocket to `127.0.0.1` only (ports 9229 / 9230 by default); remote access requires an explicitly approved tunnel; remote expression evaluation is disabled — use an approved inspector session. Shape: `inspector.open(port, host, true)`; a `ws` server tracks sessions in a `Map` by generated ID, dispatches JSON commands (`setBreakpoint`, `heapSnapshot`, `profile` — implement these, plus the session-ID generator), deletes the session on close, and on connect sends `{type:'session', sessionId, debugUrl:'chrome-devtools://devtools/bundled/inspector.html?ws=<host>:<port>'}`. Authenticate the WebSocket before accepting commands — loopback binding plus a tunnel still exposes breakpoint/profile control to whoever reaches the tunnel. An `evaluate` command throws: "Remote expression evaluation is disabled; use an approved inspector session".

Docker variant: base Node image at the current LTS the project supports, install `chromium gdb strace tcpdump vim`, `EXPOSE 9229 9230`, `NODE_OPTIONS="--inspect=127.0.0.1:9229"`, `CMD ["node", "--inspect-brk=127.0.0.1:9229", "index.js"]`. Exposing the port in Docker does not make loopback binding safe to publish — do not publish 9229/9230 beyond an approved tunnel.

## IDE integration

`.vscode/extensions.json` recommendations: `ms-vscode.vscode-js-debug`, `dbaeumer.vscode-eslint`, `ms-azuretools.vscode-docker`, `humao.rest-client`, `eamodio.gitlens`, `usernamehw.errorlens`, `wayou.vscode-todo-highlight`, `formulahendry.code-runner`. Do not add `msjsdiag.debugger-for-chrome` or `ms-vscode.vscode-typescript-tslint-plugin`; both are deprecated.

`.vscode/tasks.json` (version 2.0.0): "Start Debug Server" (`npm` task, script `debug`, no problem matcher, reveal always, dedicated panel); "Profile Application" (shell: `node --inspect-brk --cpu-prof --cpu-prof-dir=./profiles ${workspaceFolder}/src/index.js`); "Memory Snapshot" (shell: `node --inspect --expose-gc ${workspaceFolder}/scripts/heap-snapshot.js`).

## Reference

- `~/workspace/custom-skills/distributed-debugging-debug-trace/resources/implementation-playbook.md` — the playbook this file details; open it first for the safety rules and section summaries, and for the other detail files.
