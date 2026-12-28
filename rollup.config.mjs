import { createRequire } from 'module';
import terser from '@rollup/plugin-terser';

const require = createRequire(import.meta.url);
const hljsVersion = require('highlight.js/package.json').version;
const banner = `/*! \`robots-txt\` grammar built and tested with Highlight.js ${hljsVersion} */\n`;

// One config, two passes: plain `rollup -c` writes the readable assets,
// `rollup -c --environment MINIFY:1` writes the .min pair. The build script
// chains both: "rollup -c && rollup -c --environment MINIFY:1"
const MINIFY = !!process.env.MINIFY;
const ext = MINIFY ? '.min' : '';

export default {
  input: 'src/languages/robots-txt.js',
  output: [
    {
      // Pure ES module — the v12/npm asset. No side effects; consumers
      // register explicitly (or via <script type="module"> + register).
      file: `dist/robots-txt${ext}.js`,
      format: 'es',
      banner
    },
    {
      // CommonJS — THE self-registering asset: the footer runs on require,
      // so `require('highlightjs-robots-txt')` yields a registered grammar.
      file: `dist/robots-txt${ext}.cjs`,
      format: 'cjs',
      exports: 'default',
      banner,
      footer: 'require("highlight.js").registerLanguage("robots-txt", module.exports);'
    }
  ],
  plugins: MINIFY ? [terser()] : []
};