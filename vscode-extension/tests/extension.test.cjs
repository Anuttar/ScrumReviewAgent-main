const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

test('MCP server uses the host runtime without requiring node on PATH', async () => {
  let provider;
  const runtimePath = path.join('runtime with spaces', 'Code.exe');
  const settings = {
    azureDevOpsOrgUrl: 'https://dev.azure.com/example',
    azureDevOpsProject: 'Example Project',
    azureDevOpsTeam: 'Example Team',
    sharepointSiteUrl: 'https://example.sharepoint.com/sites/team',
    graphTenantId: 'example-tenant',
  };
  const vscode = {
    EventEmitter: class {
      event = () => {};
    },
    lm: {
      registerMcpServerDefinitionProvider: (_id, definitionProvider) => {
        provider = definitionProvider;
        return { dispose() {} };
      },
    },
    workspace: {
      getConfiguration: () => ({ get: (key, fallback) => settings[key] ?? fallback }),
    },
    commands: {
      registerCommand: () => ({ dispose() {} }),
    },
    McpStdioServerDefinition: class {
      constructor(label, command, args, env) {
        Object.assign(this, { label, command, args, env });
      }
    },
  };
  const extensionExports = {};
  const extensionPath = path.join(__dirname, '..', 'dist', 'extension.js');
  vm.runInNewContext(fs.readFileSync(extensionPath, 'utf8'), {
    exports: extensionExports,
    require: (name) => name === 'vscode' ? vscode : require(name),
    process: { execPath: runtimePath, env: { PATH: '' } },
  }, { filename: extensionPath });

  extensionExports.activate({
    subscriptions: [],
    secrets: { get: async () => 'test-pat' },
    asAbsolutePath: (relativePath) => path.resolve(__dirname, '..', relativePath),
  });
  const [server] = await provider.provideMcpServerDefinitions();

  assert.equal(server.command, runtimePath);
  assert.equal(server.env.ELECTRON_RUN_AS_NODE, '1');
  assert.equal(server.args.length, 1);
  assert.equal(server.args[0], path.resolve(__dirname, '..', 'server', 'mcp-server', 'dist', 'index.js'));
  assert.equal(server.env.AZURE_DEVOPS_PAT, 'test-pat');
  assert.equal(server.env.AZURE_DEVOPS_ORG_URL, settings.azureDevOpsOrgUrl);
  assert.equal(server.env.AZURE_DEVOPS_PROJECT, settings.azureDevOpsProject);
  assert.equal(server.env.AZURE_DEVOPS_TEAM, settings.azureDevOpsTeam);
  assert.equal(server.env.SHAREPOINT_SITE_URL, settings.sharepointSiteUrl);
  assert.equal(server.env.GRAPH_TENANT_ID, settings.graphTenantId);
});

test('staged MCP server starts and completes initialization', () => {
  const serverEntry = path.resolve(__dirname, '..', 'server', 'mcp-server', 'dist', 'index.js');
  const request = {
    jsonrpc: '2.0',
    id: 1,
    method: 'initialize',
    params: {
      protocolVersion: '2024-11-05',
      capabilities: {},
      clientInfo: { name: 'startup-test', version: '1.0.0' },
    },
  };
  const result = spawnSync(process.env.SARA_TEST_RUNTIME || process.execPath, [serverEntry], {
    env: {
      ...process.env,
      ELECTRON_RUN_AS_NODE: '1',
      AZURE_DEVOPS_ORG_URL: 'https://dev.azure.com/example',
      AZURE_DEVOPS_PROJECT: 'Example',
      AZURE_DEVOPS_TEAM: 'Example',
      AZURE_DEVOPS_PAT: 'startup-test-only',
      SHAREPOINT_SITE_URL: '',
      GRAPH_TENANT_ID: '',
    },
    input: `${JSON.stringify(request)}\n`,
    encoding: 'utf8',
    timeout: 20000,
  });

  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  const response = JSON.parse(result.stdout.trim());
  assert.equal(response.id, request.id);
  assert.equal(response.result.serverInfo.name, 'azure-devops-sprint');
});