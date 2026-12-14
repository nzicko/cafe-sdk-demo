import { use } from './client.js';
import { telemetry } from './client.telemetry.js';
import { SDK_VERSION } from './version.js';

use(
  telemetry({
    sdkName: "@testing_redocly/cafe-api-artifexio",
    sdkVersion: SDK_VERSION,
    client: '',
    endpoint: "https://otel.cloud.redocly.com/sdk/tk_e896b9c4eaf74e55981f686d/v1/traces",
  }),
);

export * from './client.js';
export { flush as flushTelemetry } from './client.telemetry.js';
