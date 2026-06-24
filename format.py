import re


def format_inline_style(style_str: str, indent: int = 4) -> str:
    """
    Formats inline CSS so each declaration is on its own line,
    with consistent indentation only (no key/value alignment).
    """

    style_str = style_str.strip()

    match = re.search(r'style\s*=\s*["\'](.*?)["\']', style_str)
    if match:
        style_str = match.group(1)

    declarations = [d.strip() for d in style_str.split(";") if d.strip()]

    indent_str = " " * indent
    lines = [f"{indent_str}{decl};" for decl in declarations]

    return "\n".join(lines)


def format_html(html: str, indent: int = 4) -> str:
    """
    Reformats every inline ``style="..."`` attribute found in ``html`` so that
    each CSS declaration sits on its own indented line. All other text is left
    untouched.
    """

    def _replace(match: "re.Match[str]") -> str:
        quote = match.group(1)
        declarations = format_inline_style(match.group(2), indent=indent)
        return f"style={quote}\n{declarations}\n{quote}"

    return re.sub(
        r'style\s*=\s*(["\'])(.*?)\1',
        _replace,
        html,
        flags=re.DOTALL,
    )


if __name__ == "__main__":
    import sys

    # When data is piped in (e.g. from the VS Code extension), format it and
    # write the result to stdout.
    if not sys.stdin.isatty():
        source = sys.stdin.read()
        if source:
            sys.stdout.write(format_html(source))
            sys.exit(0)

    # Otherwise fall back to a small self-demonstration.
    style = '''style="position: relative; width: 100%; height: 0; padding-top: 56.2225%; padding-bottom: 0; box-shadow: 0 2px 8px 0 rgba(63,69,81,0.16); margin-top: 1.6em; margin-bottom: 0.9em; overflow: hidden; border-radius: 8px; will-change: transform;"'''

    print(format_inline_style(style))
