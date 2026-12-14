import validateLocaleCatalogShapes from "./catalog/shapes.mjs";
import validateLocaleKeys from "./keys.mjs";

function validateLocaleCatalogs(catalogs) {
  return [...validateLocaleCatalogShapes(catalogs), ...validateLocaleKeys(catalogs)];
}

export default validateLocaleCatalogs;
