// Build input for the CJS pair — the CDN asset's contract in module form:
// register against the host's existing hljs global and export nothing.
// require() of the built asset therefore yields {} — exactly like
// evaluating the classic script-tag asset did.
import grammar from './languages/robots-txt.js';
hljs.registerLanguage("robots-txt", grammar);