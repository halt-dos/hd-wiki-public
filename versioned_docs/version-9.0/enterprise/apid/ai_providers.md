# AI Providers

The AI models used for AI code review and the AI confidence score.

## Overview

AI providers power AI code review and the AI confidence score for SAST findings. The scanner on the mitigation node calls the provider's model. You can use a hosted provider or a model inside your network.

:::caution
Source files of the scanned repositories are sent to the provider. To keep code on premises, use Ollama or an OpenAI-compatible server inside your network.
:::

![AI Providers settings in the Haltdos demo](/img/apid/v9/demo/ai-providers.png)

## How to Use

1. Go to **Stack > APID > Integration > AI Providers**.
2. Click **Add provider**.
3. Choose the **Provider**. It fills in the endpoint and headers for you.
4. Enter the model and the API key, and click **Save provider**.
5. Click **Test connection** on the row to check that the model answers.
6. Turn on the AI features per collection in [Settings > Scanning](./collections/settings.md#scanning).

## Description

| Field | Description |
| --- | --- |
| Name | Shown in the list and when picking a provider |
| Provider | Fills in the endpoint and headers for you |
| Data sharing | What leaves the mitigation node |
| API format | How requests are built and answers are read |
| Endpoint | Full URL of the chat or generate API. A local address such as `127.0.0.1` means the mitigation node itself |
| Model | Sent as the model in every request |
| API key | Stored on the console and the mitigation node only |
| Default | Used when a scan does not pick a provider |
| Enabled | Pause the provider without deleting it. A paused provider cannot be the default |

### Custom Provider

For other APIs, set how requests are built:

| Field | Description |
| --- | --- |
| Request body | JSON sent to the endpoint. `{{model}}`, `{{system}}`, `{{prompt}}` and `{{max_tokens}}` are filled in for each request; put the text ones inside quotes |
| Response path | Where the reply text is in the answer, for example `choices.0.message.content` |
| Auth header / Auth prefix | Header that carries the key, and the text before it, for example `Authorization` and `Bearer ` |
| Version header / value | An extra header some APIs require |
| Extra headers | Sent with every request. Values show in the console, so put secrets in the API key |
