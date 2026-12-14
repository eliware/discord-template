import { join } from "node:path";

function loadApplicationEnvironment(rootDir, configureEnvironment) {
  return configureEnvironment({ path: join(rootDir, ".env") });
}

export default loadApplicationEnvironment;
