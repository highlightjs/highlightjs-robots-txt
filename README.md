# robots.txt - a language grammar for highlight.js

![version](https://badgen.net/npm/v/highlightjs-robots-txt) ![license](https://badgen.net/badge/license/MIT/blue)
![install size](https://badgen.net/packagephobia/install/highlightjs-robots-txt) ![minified size](https://badgen.net/bundlephobia/min/highlightjs-robots-txt)

## Usage

The ES modules are the canonical build. The CJS files are an optional extra for
Highlight.js v11. Install the package from npm, or copy the files you need from
`dist/` into your project. See the
[language contribution guide](https://highlightjs.readthedocs.io/en/latest/language-contribution.html).

| File | Format | Use |
|---|---|---|
| `dist/robots-txt.js`, `dist/robots-txt.min.js` | ES module | default export is the grammar; you register it |
| `dist/robots-txt.cjs`, `dist/robots-txt.min.cjs` | CommonJS | v11: registers itself on the global `hljs` |

### ES modules

With npm:

```javascript
import hljs from 'highlight.js';
import robotsTxt from 'highlightjs-robots-txt';

hljs.registerLanguage('robots-txt', robotsTxt);
```

In the browser, with files copied into your project:

```html
<script type="module">
  import hljs from '/assets/highlight.min.js';
  import robotsTxt from '/assets/robots-txt.min.js';

  hljs.registerLanguage('robots-txt', robotsTxt);
  hljs.highlightAll();
</script>
```

### Highlight.js v11 (CJS)

The CJS files register the grammar as soon as they load, and export nothing.
The global `hljs` must exist first.

With script tags, copy `dist/robots-txt.min.cjs` into your project. Your server must
send `.cjs` files as JavaScript; some do not by default.

```html
<script src="/assets/highlight.min.js"></script>
<script src="/assets/robots-txt.min.cjs"></script>
<script>hljs.highlightAll();</script>
```

With `require()`:

```javascript
globalThis.hljs = require('highlight.js');
require('highlightjs-robots-txt');
```

`hljs.registerLanguage('robots-txt', require('highlightjs-robots-txt'))` does not work, because
`require()` returns `{}`.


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
