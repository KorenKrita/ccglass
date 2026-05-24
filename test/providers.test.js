import { test } from "node:test";
import assert from "node:assert/strict";
import { PICKABLE, resolveProvider } from "../src/providers.js";

test("deepseek provider wraps DeepSeek-TUI with OpenAI-compatible capture", () => {
  const provider = resolveProvider("deepseek");

  assert.equal(provider.label, "DeepSeek-TUI");
  assert.equal(provider.command, "deepseek");
  assert.equal(provider.format, "openai");
  assert.equal(provider.envVar, "DEEPSEEK_BASE_URL");
  assert.equal(provider.upstream, "https://api.deepseek.com");
});

test("deepseek-tui alias wraps the runtime binary directly", () => {
  const provider = resolveProvider("deepseek-tui");

  assert.equal(provider.label, "DeepSeek-TUI");
  assert.equal(provider.command, "deepseek-tui");
  assert.equal(provider.format, "openai");
  assert.equal(provider.envVar, "DEEPSEEK_BASE_URL");
});

test("deepseek can be used as a run provider override", () => {
  const provider = resolveProvider("custom-agent", "deepseek");

  assert.equal(provider.command, "custom-agent");
  assert.equal(provider.format, "openai");
  assert.equal(provider.envVar, "DEEPSEEK_BASE_URL");
});

test("deepseek is available in the interactive picker", () => {
  assert.ok(PICKABLE.includes("deepseek"));
});

test("envVarOverride replaces the provider default envVar", () => {
  const provider = resolveProvider("claude", undefined, "MY_CUSTOM_BASE_URL");

  assert.equal(provider.envVar, "MY_CUSTOM_BASE_URL");
  assert.equal(provider.command, "claude");
  assert.equal(provider.format, "anthropic");
});

test("envVarOverride applies when using a provider override", () => {
  const provider = resolveProvider("my-tool", "openai", "MY_OPENAI_BASE_URL");

  assert.equal(provider.command, "my-tool");
  assert.equal(provider.format, "openai");
  assert.equal(provider.envVar, "MY_OPENAI_BASE_URL");
});

test("envVarOverride applies to unknown command fallback", () => {
  const provider = resolveProvider("unknown-cli", undefined, "VENDOR_API_URL");

  assert.equal(provider.command, "unknown-cli");
  assert.equal(provider.envVar, "VENDOR_API_URL");
});
