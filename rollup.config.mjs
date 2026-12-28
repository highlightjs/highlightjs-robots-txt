import terser from '@rollup/plugin-terser';

// Banner is version-free on purpose: the build stamps no highlight.js
// release, so identical sources always produce identical dist bytes.
const banner = '/*! `robots-txt` grammar for Highlight.js */\n';

// One config file, two passes: plain `rollup -c` writes the readable assets,
// `rollup -c --environment MINIFY:1` writes the .min pair. The build script
// chains both: "rollup -c && rollup -c --environment MINIFY:1"
const MINIFY = !!process.env.MINIFY;
const ext = MINIFY ? '.min' : '';

export default [
  {
    // Pure ES module — the v12/npm asset. No side effects; consumers
    // register explicitly (or via <script type="module"> + register).
    input: 'src/languages/robots-txt.js',
    output: {
      file: `dist/robots-txt${ext}.js`,
      format: 'es',
      banner
    },
    plugins: MINIFY ? [terser()] : []
  },
  {
    // CommonJS — THE self-registering asset, and the CDN asset's contract
    // carried into a require()-able module: registers against the host's
    // EXISTING hljs global (window.hljs in a browser, a global assignment
    // in Node), never loads highlight.js itself, and exports NOTHING —
    // require() returns {} by design. The registration lives in the tiny
    // entry (src/cjs-entry.js), not in the grammar file.
    input: 'src/cjs-entry.js',
    output: {
      file: `dist/robots-txt${ext}.cjs`,
      format: 'cjs',
      banner
    },
    plugins: MINIFY ? [terser()] : []
  }
];