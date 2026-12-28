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

### ESM — import and register

The v12-native path. Import the ESM artifact and register it with your
highlight.js instance:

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
  import hljs from "https://cdn.example.com/highlight.min.js";
  import robotsTxt from "https://unpkg.com/highlightjs-robots-txt/dist/robots-txt.min.js";

  hljs.registerLanguage("robots-txt", robotsTxt);
  hljs.highlightAll();
</script>
```

### CJS — require()

The CommonJS artifact is the classic CDN asset's contract carried into a
require()-able module — it registers and exports nothing:

```javascript
require('highlightjs-robots-txt');  // registers robots-txt + its aliases
```

It assumes your core is already present as an `hljs` global — the classic
load-order rule carries over: core first, grammar second (in Node, assign
`global.hljs` before requiring). `require()` returns `{}` by design, just
like evaluating the old script-tag asset did: the grammar is registered on
the global, not handed back.

The legacy self-registering script-tag asset (`robots-txt.min.js` as an IIFE)
is no longer shipped; the browser snippet above replaces it.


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
