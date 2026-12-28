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
  global — the same assumption the classic built assets made. The footer
  never loads highlight.js itself.

### Node or any build system

```javascript
// CommonJS: requiring registers the grammar against the existing hljs global
require('highlightjs-robots-txt');

// ESM: import and register explicitly
import hljs from 'highlight.js';
import robotsTxt from 'highlightjs-robots-txt';
hljs.registerLanguage('robots-txt', robotsTxt);
hljs.highlightAll();
```

### Browser / static sites

The legacy self-registering script-tag asset (`robots-txt.min.js` as an
IIFE) is no longer shipped. Load the ESM artifact as a module instead:

```html
<script type="module">
  // Core import: any highlight.js ESM build / CDN URL — the contribution
  // guide carries the canonical v12 snippet.
  import robotsTxt from "https://unpkg.com/highlightjs-robots-txt/dist/robots-txt.min.js";
  hljs.registerLanguage("robots-txt", robotsTxt);
  hljs.highlightAll();
</script>
```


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
