import {normalizeCatalog,type Content} from "./catalog";
import seed from "./seed-content.json";
// Shown until content is first saved in the admin studio. Kept apart from initialContent,
// which i18n compares against to know whether a built-in translation still applies.
export const seedContent=normalizeCatalog(seed as Content);
