import { readFile, writeFile, mkdir } from "node:fs/promises";
import openapiTS, { astToString } from "openapi-typescript";
const path = "contracts/tg-api/1.0.0/openapi.json";
const file = "src/generated/tg-api.ts";
const check = process.argv.includes("--check");
try {
  const spec = JSON.parse(await readFile(path, "utf8"));
  if (
    !/^3\.1\.\d+$/.test(spec.openapi) ||
    spec.info?.version !== "1.0.0" ||
    !Object.keys(spec.paths ?? {}).length
  )
    throw Error(
      "Expected OpenAPI 3.1, TG-API version 1.0.0 and a non-empty paths object",
    );
  function validate(node) {
    if (!node || typeof node !== "object") return;
    if ("$ref" in node && !String(node.$ref).startsWith("#/"))
      throw Error("Provide one bundled contract with local refs");
    Object.values(node).forEach(validate);
  }
  validate(spec);
  const generated =
    "// Generated from TG-API 1.0.0. Do not edit.\n" +
    astToString(await openapiTS(spec));
  if (check) {
    if (generated !== (await readFile(file, "utf8")))
      throw Error("Contract changed: regenerate and review the client.");
  } else {
    await mkdir("src/generated", { recursive: true });
    await writeFile(file, generated);
  }
} catch (error) {
  console.error(`TG-API contract check failed: ${error.message}`);
  process.exitCode = 1;
}
