# Plan 430 — bump DeepSeek V4.1 Flash to 1214

## Motivation

[#430](https://github.com/alex-moon/tova/issues/430): DeepSeek V4.1 Flash 1214 is
served by both DeepInfra (`deepseek-ai/DeepSeek-V4.1-Flash-1214`) and Fireworks
(`accounts/fireworks/models/deepseek-v4p1-flash-1214`), confirmed against both
provider APIs with live completions. Prod `.env` is already updated to 1214; the
code needs the provider mapping and static metadata so chat races both providers
and tasks size/price correctly.

## Decisions

- **Chat racing needs the display-to-Fireworks id map.** `CHAT_MODEL` carries the
  DeepInfra-format display id, which is also what gets persisted on messages.
  Fireworks receives its own id from `BACKEND_IDS`. Add the 1214 entry there so
  `chatBackends()` races DeepInfra + Fireworks; unknown overrides still ride
  DeepInfra alone.
- **Tasks stay DeepInfra-only.** `TASK_PROVIDER` pins DeepInfra and `TASK_MODEL`
  is sent verbatim, so the task path only needs the DeepInfra id. Bump the
  default `TASK_MODEL` to `deepseek-ai/DeepSeek-V4.1-Flash-1214`.
- **Keep historical metadata.** Add 1214 to `CONTEXT_LENGTHS` and
  `MODEL_PRICES` alongside the existing 1017 / unversioned rows so old traces
  keep pricing and inputs still size against the 1M context.
- **Prices.** DeepInfra API metadata lists $0.20/$0.60 per 1M input/output;
  Fireworks' model/pricing pages list $0.15/$0.60. Context is 1,048,576 on both.

## Done

- [x] `BACKEND_IDS` maps 1214 to DeepInfra + Fireworks ids
- [x] default `TASK_MODEL` bumped to 1214
- [x] `CONTEXT_LENGTHS` / `MODEL_PRICES` include 1214
- [x] docs, `.env.example`, and eval sweep expectation updated
- [x] `npm run ci` green

## Follow-ups

- None.
