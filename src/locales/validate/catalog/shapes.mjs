import isStringCatalog from "./shape.mjs";

function validateLocaleCatalogShapes(catalogs) {
  return catalogs.flatMap(({ file, values }) =>
    isStringCatalog(values) ? [] : [`invalid locale catalog: ${file}`],
  );
}

export default validateLocaleCatalogShapes;
