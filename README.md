# robots.txt - a language grammar for highlight.js

![version](https://badgen.net/npm/v/highlightjs-robots-txt) ![license](https://badgen.net/badge/license/MIT/blue)
![install size](https://badgen.net/packagephobia/install/highlightjs-robots-txt) ![minified size](https://badgen.net/bundlephobia/min/highlightjs-robots-txt)

## Usage

Four dist artifacts ship from one grammar source, per the
[language contribution guide](https://highlightjs.readthedocs.io/en/latest/language-contribution.html):

* `dist/robots-txt.js` / `dist/robots-txt.min.js` — pure ES modules
  (default export: the grammar function; you register it).
* `dist/robots-txt.cjs` / `dist/robots-txt.min.cjs` — CommonJS,
  **self-registering**: requiring the package registers `robots-txt`
  (plus its aliases `robotstxt`, `robots.txt`) against the existing `hljs`
  global and exports nothing — the classic CDN asset's contract, carried
  into a require()-able module. It never loads highlight.js itself.

### ESM — the preferred path (Node and browser)

ESM is the preferred path in Node, and the module path for the browser.
Import the ESM artifact and register it with your highlight.js instance:

```javascript
import hljs from 'highlight.js';  // or any highlight.js ESM build
import robotsTxt from 'highlightjs-robots-txt';

hljs.registerLanguage('robots-txt', robotsTxt);
hljs.highlightAll();
```

In the browser, load both files as modules (the contribution guide carries
the canonical v12 snippet):

```html
<script type="module">
  // Core import: any highlight.js ESM build — cdn.example.com stands in
  // for your CDN of choice (the v12 CDN URL once published).
  import hljs from "https://cdn.example.com/highlight.min.js";
  // Grammar import: unpkg versionless URL tracks the latest release.
  import robotsTxt from "https://unpkg.com/highlightjs-robots-txt/dist/robots-txt.min.js";

  hljs.registerLanguage("robots-txt", robotsTxt);
  hljs.highlightAll();
</script>
```

### CJS — the browser / global-script world (v11)

The v11 core, loaded via a classic script tag, is what puts `hljs` in scope:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.13.0/highlight.min.js"></script>
```

From your bundler-driven app code, the CommonJS artifact registers against
that global — the classic CDN asset's contract, carried into a
require()-able module:

```javascript
require('highlightjs-robots-txt');  // registers robots-txt + its aliases
```

`require()` returns `{}` by design, just like evaluating the old
script-tag asset did: the grammar is registered on the global, not handed
back. The old IIFE build is gone — this pairing replaces it in the v11
global world. In Node, and in v12 browsers, the ESM section above is the
preferred path.


## License

Highlight.js is released under the MIT License. See [LICENSE][1] file
for details.

### Author

Thomas LÉVEIL <thomasleveil@gmail.com>

### Maintainer

Josh Goebel <hello@joshgoebel.com>


## Links

- The official site for the Highlight.js library is <https://highlightjs.org/>.
- The Highlight.js GitHub project: <https://github.com/highlightjs/highlight.js>
- Learn more about robots.txt: <https://support.google.com/webmasters/answer/6062608?hl=en>

[1]: https://github.com/highlightjs/highlightjs-robots-txt/blob/master/LICENSE
