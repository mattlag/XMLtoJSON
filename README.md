# XMLtoJSON

I know there are probably 13.5 Million of these already, but I wanted to do one myself, okay?

## How to use

XMLtoJSON is a dependency-free ES module. It requires a global `DOMParser`, as
provided by modern browsers. Installing the npm package does not add a parser
to Node.js. The return value is a JavaScript object; use `JSON.stringify` if
you need a JSON string.

#### 1. Use locally (direct .js import)

If you have the XMLtoJSON.js file locally, you can import and use it as an ES module:

```js
// Import the function (ES module)
import { XMLtoJSON } from './XMLtoJSON.js';

const xmlString = `<note><to>User</to><from>AI</from><body>Hello!</body></note>`;
const result = XMLtoJSON(xmlString);
console.log(result);
```

#### 2. Install from npm (scoped package)

First, install the package:
```sh
npm install @mattlag/xmltojson
```

Then import and use it in your project:

```js
// Import from node_modules (ES module)
import { XMLtoJSON } from '@mattlag/xmltojson';

const xmlString = `<note><to>User</to><from>AI</from><body>Hello!</body></note>`;
const result = XMLtoJSON(xmlString);
console.log(result);
```

> **Note:** The package is published under the `@mattlag` scope. Use `@mattlag/xmltojson` in your import and install commands.

#### Optional trim argument

The second argument, `trimOptions`, applies to text, attribute values, comments,
CDATA, and processing instruction data. All options default to `true`.

- `trimWhitespace`: Remove all leading and trailing whitespace **first**, including tabs and newlines, even if the other options are disabled.
- `trimNewlines`: Remove remaining line breaks (`\n`, `\r`).
- `trimTabs`: Remove remaining tabs (`\t`).

To keep spaces around inline elements and preserve whitespace as supplied by the DOM:

```js
const result = XMLtoJSON('<p>Hello <b>there</b> friend!</p>', {
    trimWhitespace: false,
    trimNewlines: false,
    trimTabs: false,
});
// result.content:
// ['Hello ', { name: 'b', attributes: {}, content: ['there'] }, ' friend!']
```

The XML parser itself normalizes some whitespace and resolves character references
before conversion. `xml:space` is kept as an attribute, not interpreted as a trim option.

## Result structure

The result represents the root element. Each element has a qualified `name`,
an `attributes` object, and `content`. Namespace prefixes and `xmlns` declarations
are retained. The XML declaration and nodes outside the root are not returned.

- An element with no children (`<r/>` or `<r></r>`) has `content: ''`.
- Otherwise, `content` is an ordered array of strings and child objects. Empty
  text strings are omitted, so `<r>  </r>` has `content: []` by default.
- Comments are strings such as `'<!-- note -->'`.
- CDATA and processing instructions are objects with string `content`, empty
  `attributes`, and the name `#cdata-section` or the instruction target, respectively.

## Errors

`XMLtoJSON` throws a `SyntaxError` if `DOMParser` is unavailable, the document
has no root, or the browser returns a recognized XML parse error. Diagnostic
wording and error documents vary by browser. An ordinary `<parsererror/>`
is valid data, but XML that exactly mimics a browser's error document can be
indistinguishable from a parsing failure.

## Running the example and tests

Serve this directory over HTTP (for example, `python -m http.server 8000 --bind 127.0.0.1`).
Open [the example](http://127.0.0.1:8000/example.html) or
[the regression tests](http://127.0.0.1:8000/test/). The tests run on page load.
**Run benchmarks** measures conversion including DOM parsing, with three warm-ups
and eleven timed runs per input. Timings are informational and do not determine
whether tests pass.

## Publishing to npm

The [publish workflow](.github/workflows/publish.yml) publishes stable GitHub
releases to npm's `latest` tag. Pushes, tags alone, drafts, and prereleases do
not publish the package.

Once the workflow is on the default branch, configure a GitHub Actions
[trusted publisher](https://docs.npmjs.com/trusted-publishers/) in the npm
settings for `@mattlag/xmltojson`. Use owner `mattlag`, repository `XMLtoJSON`,
and workflow filename `publish.yml`. Leave the environment blank and allow
`npm publish`. No npm token is needed.

For each release, commit the new stable version in `package.json`, then publish
a GitHub release from that commit with the matching `v`-prefixed tag (for
example, `v2.1.0` for `2.1.0`). The workflow rejects mismatched tags.

# License & Copyright

Copyright © 2026 Matthew LaGrandeur

Released under [GPL 3.0](https://www.gnu.org/licenses/gpl-3.0-standalone.html)

## Author

| ![Matthew LaGrandeur's picture](https://1.gravatar.com/avatar/f6f7b963adc54db7e713d7bd5f4903ec?s=70) |
| ---------------------------------------------------------------------------------------------------- |
| [Matthew LaGrandeur](http://mattlag.com/)                                                            |
| matt[at]mattlag[dot]com                                                                              |
