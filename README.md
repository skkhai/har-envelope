# har-envelope

Summarize HAR requests by origin, response class and body size. Excludes query strings, headers and bodies.

**MIT · No dependencies · No API key**

## Try it

Download [index.html](index.html) with GitHub’s raw download button and open it locally. Drop a small text file or paste your own input. The browser shows the change in UTF-8 bytes. Token usage varies by model.

For the terminal, download [press.mjs](press.mjs) and use Node.js 22 or later.

```
node press.mjs --demo
node press.mjs input.txt
```

## har-envelope example

```
{"log":{"entries":[{"request":{"url":"https://example.org/x?id=4"},"response":{"status":200,"bodySize":12}}]}}
```

Output

```
https://example.org 2xx ×1  12 B  unknown 0
```


## Limits and testing

Use small UTF-8 files. The browser file picker accepts 500 KB. Inputs are read in memory. Text matching is heuristic and may miss multiline syntax or unusual formats. Empty output can mean no matches. Inspect the original before acting. These tools can retain private data and are unsuitable for guaranteed anonymization.

Run `node --test test.mjs` from a checkout. Please include a minimal synthetic example and expected result with bug reports. Independent community project.
