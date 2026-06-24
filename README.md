# HTML Inline Style Formatter

A minimal VS Code extension. Select HTML containing inline `style="..."`
attributes, run the command, and the selection is replaced with a version where
each CSS declaration sits on its own indented line.

It works by piping the selected text through the project's Python script:
`vscode-format-selected-html-to-wrap-inline-css-lines-in-style-attributes.py`.

## Run it (development)

1. Open this folder (`vscode-html-style-formatter/`) in VS Code.
2. Press `F5` to launch an Extension Development Host.
3. In the new window, select some HTML, open the Command Palette
   (`Ctrl+Shift+P`) and run **Format Inline HTML Styles in Selection**.

No `npm install` is required — the extension only uses built-in Node and the
`vscode` API.

## Settings

- `htmlStyleFormatter.pythonPath` — interpreter to use (default `python3`).
- `htmlStyleFormatter.scriptPath` — path to the formatter script. Supports
  `${workspaceFolder}`.

## Example

Selecting:

```html
<div style="position: relative; width: 100%; overflow: hidden;"></div>
```

becomes:

```html
<div style="
    position: relative;
    width: 100%;
    overflow: hidden;
"></div>
```
