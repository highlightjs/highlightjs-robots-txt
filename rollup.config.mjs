import terser from '@rollup/plugin-terser';

// Banner is version-free on purpose: the build stamps no highlight.js
// release, so identical sources always produce identical dist bytes.
const banner = '/*! `robots-txt` grammar for Highlight.js */\n';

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
      // CommonJS — THE self-registering asset: the footer runs on require
      // and registers against the host's EXISTING hljs global (window.hljs
      // in a browser, a global assignment in Node). It never loads or
      // instantiates highlight.js itself — a second core instance would
      // leave the grammar invisible to the app's own.
      file: `dist/robots-txt${ext}.cjs`,
      format: 'cjs',
      exports: 'default',
      banner,
      footer: 'hljs.registerLanguage("robots-txt", module.exports);'
    }
  ],
  plugins: MINIFY ? [terser()] : []
};