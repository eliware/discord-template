import validateLocalizedHelpFields from "./localized-fields.mjs";
import validateSupportedHelpLocalizationKeys from "./localization-keys.mjs";

function validateHelpLocalizations(definition) {
  return [
    ...validateSupportedHelpLocalizationKeys(definition),
    ...validateLocalizedHelpFields(definition),
  ];
}

export default validateHelpLocalizations;
