#!/usr/bin/env python3
"""Apply config.json to the page header and rebuild both feeds from posts.json.

Run from any directory with Python 3. The default is site/; use --site-dir demo for the examples.
No extra packages are needed; clients will eventually replace this helper.
"""

from __future__ import annotations

import argparse
import json
import re
from datetime import datetime, timezone
from email.utils import format_datetime
from html import escape
from pathlib import Path
from urllib.parse import urlencode, urljoin, urlparse


SITE_ROOT = Path(__file__).resolve().parent.parent / "site"
CODE_TOKEN_TYPES = {
    "keyword", "call", "property", "type", "string", "number",
    "comment", "dotAccess", "preprocessing",
}
# Match the browser's ECMAScript whitespace for inline Markdown, not Python's
# broader isspace()/strip() rules. Keep in step with the client specification.
MARKDOWN_WHITESPACE = (
    "\t\n\v\f\r \u00a0\u1680"
    "\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200a"
    "\u2028\u2029\u202f\u205f\u3000\ufeff"
)


def main() -> None:
    global SITE_ROOT
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site-dir", type=Path, default=SITE_ROOT,
                        help="Directory containing index.html, config.json, and posts.json")
    SITE_ROOT = parser.parse_args().site_dir.resolve()

    missing = [name for name in ["index.html", "config.json", "posts.json"]
               if not (SITE_ROOT / name).is_file()]
    if missing:
        parser.error(f"Missing site files in {SITE_ROOT}: {', '.join(missing)}. "
                     "See MANUAL_EDITING.md for setup, or use --site-dir demo.")

    config = read_json(SITE_ROOT / "config.json")
    posts = read_json(SITE_ROOT / "posts.json")

    apply_config(config)
    generate_feeds(config, posts)

    print("Updated site metadata and feeds.")


# Page metadata and generated feeds
def apply_config(config: dict) -> None:
    """Update marked settings in index.html, leaving the rest of the page alone."""
    index_path = SITE_ROOT / "index.html"
    html = index_path.read_text(encoding="utf-8")

    site_title = config.get("site", {}).get("title") or "Personal Website"
    site_description = config.get("site", {}).get("description") or ""
    site_language = config.get("site", {}).get("language") or "en"
    colors = config.get("theme", {}).get("colors", {})
    theme_color = colors.get("backgroundDeep") or colors.get("background") or "#ffffff"
    font_stylesheet = config.get("theme", {}).get("fontStylesheet") or "data:text/css,"
    assets = config.get("assets", {})

    html = re.sub(r'<html lang="[^"]*">', f'<html lang="{attr_escape(site_language)}">', html)
    html = replace_tag_content(html, "title", text_escape(site_title))
    html = replace_meta_content(html, "description", site_description)
    html = replace_meta_content(html, "theme-color", theme_color)
    html = replace_alternate_title(html, "application/rss+xml", f"{site_title} RSS")
    html = replace_alternate_title(html, "application/feed+json", f"{site_title} JSON Feed")
    html = replace_config_href(html, "font", font_stylesheet)

    for key in ["favicon32", "favicon16", "appleTouchIcon", "shortcutIcon"]:
        value = assets.get(key) or ""
        html = replace_config_href(html, f'favicon="{key}"', value)

    index_path.write_text(html, encoding="utf-8")


def generate_feeds(config: dict, posts: list[dict]) -> None:
    feeds_dir = SITE_ROOT / "feeds"
    feeds_dir.mkdir(exist_ok=True)

    site = site_config(config)
    rss = rss_feed_template(posts, site)
    json_feed = json_feed_template(posts, site)

    (feeds_dir / "rss.xml").write_text(rss, encoding="utf-8")
    (feeds_dir / "feed.json").write_text(json.dumps(json_feed, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def site_config(config: dict) -> dict:
    site = config.get("site", {})
    profile = config.get("profile", {})
    return {
        "title": site.get("title") or "Personal Website",
        "author_name": profile.get("name") or profile.get("handle") or "Author",
        "url": without_trailing_slash(site.get("url") or ""),
        "description": site.get("description") or profile.get("bio") or "",
        "language": site.get("language") or "en",
        "thread_label": config.get("labels", {}).get("thread") or "Thread",
    }


def rss_feed_template(posts: list[dict], site: dict) -> str:
    latest_date = posts[0].get("date") if posts else datetime.now(timezone.utc).strftime("%Y-%m-%d")
    threads = thread_index(posts)
    items = "\n".join(rss_item_template(post, site, threads) for post in posts)
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>{xml_escape(site["title"])}</title>
    <link>{xml_escape(site["url"])}</link>
    <description>{xml_escape(site["description"])}</description>
    <dc:creator>{xml_escape(site["author_name"])}</dc:creator>
    <language>{xml_escape(site["language"])}</language>
    <lastBuildDate>{xml_escape(rss_date(latest_date))}</lastBuildDate>
    <atom:link href="{xml_escape(absolute_url("feeds/rss.xml", site))}" rel="self" type="application/rss+xml" />
{items}
  </channel>
</rss>
"""


def rss_item_template(post: dict, site: dict, threads: dict) -> str:
    url = post_url(post, site)
    description = post_summary(post, site)
    content = post_content_html(post, site, threads)
    return f"""    <item>
      <link>{xml_escape(url)}</link>
      <guid isPermaLink="true">{xml_escape(url)}</guid>
      <pubDate>{xml_escape(rss_date(post.get("date", "")))}</pubDate>
      <dc:creator>{xml_escape(site["author_name"])}</dc:creator>
      <description>{xml_escape(description)}</description>
      <content:encoded><![CDATA[{cdata_escape(content)}]]></content:encoded>
    </item>"""


def json_feed_template(posts: list[dict], site: dict) -> dict:
    author = {"name": site["author_name"], "url": site["url"]}
    threads = thread_index(posts)
    return {
        "version": "https://jsonfeed.org/version/1.1",
        "title": site["title"],
        "home_page_url": site["url"],
        "feed_url": absolute_url("feeds/feed.json", site),
        "description": site["description"],
        "authors": [author],
        "language": site["language"],
        "items": [
            {
                "id": post_url(post, site),
                "url": post_url(post, site),
                "authors": [author],
                "content_html": post_content_html(post, site, threads),
                "summary": post_summary(post, site),
                "date_published": json_date(post.get("date", "")),
            }
            for post in posts
        ],
    }


# Content rendering: keep Markdown and token rules in step with script.js.
def post_content_html(post: dict, site: dict, threads: dict | None = None) -> str:
    rendered_blocks = "\n".join(filter(None, (content_block_html(block, site) for block in normalized_content_blocks(post))))
    thread_links = thread_links_html(post, site, threads or {})
    content = "\n".join(filter(None, [rendered_blocks, thread_links]))
    return f"""<article>
{content}
</article>"""


def content_block_html(block: dict, site: dict) -> str:
    block_type = block.get("type")

    if block_type == "paragraph":
        return f'  <p>{paragraph_text_html(block.get("text", ""), site)}</p>'

    if block_type == "quote":
        return f'  <blockquote>{paragraph_text_html(block.get("text", ""), site)}</blockquote>'

    if block_type == "image":
        src = absolute_url(block.get("src", ""), site)
        alt = block.get("alt", "")
        return f'  <p><img src="{attr_escape(src)}" alt="{attr_escape(alt)}"></p>'

    if block_type == "video":
        src = absolute_url(block.get("src", ""), site)
        label = block.get("alt") or "Video"
        return f'  <p><a href="{attr_escape(src)}">{text_escape(label)}</a></p>'

    if block_type == "link" and block.get("url"):
        label = block.get("title") or block.get("url")
        return f'  <p><a href="{attr_escape(block.get("url"))}">{text_escape(label)}</a></p>'

    if block_type == "code":
        language = block.get("language") or ""
        return f'  <pre><code class="language-{attr_escape(language)}">{code_content_html(block)}</code></pre>'

    return ""


def code_content_html(block: dict) -> str:
    """Display externally prepared tokens only when they match the plain code."""
    code = str(block.get("code") or "")
    tokens = block.get("tokens")

    if not isinstance(tokens, list) or not tokens:
        return text_escape(code)

    for token in tokens:
        if not isinstance(token, dict) or not isinstance(token.get("text"), str):
            return text_escape(code)
        if "type" in token and (not isinstance(token["type"], str) or token["type"] not in CODE_TOKEN_TYPES):
            return text_escape(code)

    if "".join(token["text"] for token in tokens) != code:
        return text_escape(code)

    return "".join(
        f'<span class="{token["type"]}">{text_escape(token["text"])}</span>'
        if "type" in token else text_escape(token["text"])
        for token in tokens
    )


def paragraph_text_html(value: str, site: dict) -> str:
    return inline_markdown_html(str(value or ""), site).replace("\r\n", "\n").replace("\n", "<br>\n  ")


def inline_markdown_html(value: str, site: dict) -> str:
    source = str(value or "")
    html = []
    text = []
    index = 0

    def flush_text() -> None:
        if text:
            html.append(text_escape("".join(text)))
            text.clear()

    while index < len(source):
        character = source[index]

        if character == "\\" and is_escapable_markdown_character(source[index + 1:index + 2]):
            text.append(source[index + 1])
            index += 2
            continue

        if character == "`":
            code = parse_markdown_code_span(source, index)
            if code:
                flush_text()
                html.append(f"<code>{text_escape(code['text'])}</code>")
                index = code["end_index"]
                continue

        if character == "[":
            link = parse_markdown_link(source, index)
            if link:
                flush_text()
                html.append(markdown_link_html(link["label"], link["href"], site))
                index = link["end_index"]
                continue

        if character in ["*", "_"]:
            emphasis = parse_markdown_emphasis(source, index, character)
            if emphasis:
                flush_text()
                html.append(f"<em>{inline_markdown_html(emphasis['text'], site)}</em>")
                index = emphasis["end_index"]
                continue

        text.append(character)
        index += 1

    flush_text()
    return "".join(html)


def parse_markdown_code_span(source: str, start_index: int) -> dict | None:
    end_index = source.find("`", start_index + 1)
    if end_index == -1:
        return None
    return {"text": source[start_index + 1:end_index], "end_index": end_index + 1}


def parse_markdown_link(source: str, start_index: int) -> dict | None:
    label_end = source.find("]", start_index + 1)
    if label_end == -1 or source[label_end + 1:label_end + 2] != "(":
        return None

    href_end = source.find(")", label_end + 2)
    if href_end == -1:
        return None

    label = source[start_index + 1:label_end]
    href = source[label_end + 2:href_end].strip(MARKDOWN_WHITESPACE)
    if not label or not is_safe_markdown_href(href):
        return None

    return {"label": label, "href": href, "end_index": href_end + 1}


def parse_markdown_emphasis(source: str, start_index: int, marker: str) -> dict | None:
    if not can_open_markdown_emphasis(source, start_index, marker):
        return None

    end_index = start_index + 1
    while True:
        end_index = source.find(marker, end_index)
        if end_index == -1:
            return None

        text = source[start_index + 1:end_index]
        if text.strip(MARKDOWN_WHITESPACE) and source[end_index - 1] != "\\" and can_close_markdown_emphasis(source, end_index, marker):
            return {"text": text, "end_index": end_index + 1}

        end_index += 1


def can_open_markdown_emphasis(source: str, index: int, marker: str) -> bool:
    previous = source[index - 1:index]
    next_character = source[index + 1:index + 2]
    if not next_character or next_character in MARKDOWN_WHITESPACE:
        return False
    return marker != "_" or not is_word_character(previous)


def can_close_markdown_emphasis(source: str, index: int, marker: str) -> bool:
    previous = source[index - 1:index]
    next_character = source[index + 1:index + 2]
    if not previous or previous in MARKDOWN_WHITESPACE:
        return False
    return marker != "_" or not is_word_character(next_character)


def markdown_link_html(label: str, href: str, site: dict) -> str:
    target = ' target="_blank" rel="noopener noreferrer"' if re.match(r"^https?://", href, re.IGNORECASE) else ""
    return f'<a href="{attr_escape(feed_href(href, site))}"{target}>{inline_markdown_html(label, site)}</a>'


def feed_href(href: str, site: dict) -> str:
    # Readers open feeds away from the website, so local links need its full URL.
    if href.startswith("/"):
        return absolute_url(href, site)
    return href


def is_safe_markdown_href(value: str) -> bool:
    return bool(re.match(r"^(https?://|mailto:|/(?!/)|#)", value or "", re.IGNORECASE))


def is_escapable_markdown_character(value: str) -> bool:
    return value in ["*", "_", "`", "[", "]", "(", ")", "\\"]


def is_word_character(value: str) -> bool:
    return bool(re.match(r"[A-Za-z0-9]", value or ""))


def normalized_content_blocks(post: dict) -> list[dict]:
    blocks = post.get("content")
    if not isinstance(blocks, list):
        return []

    normalized = []
    for block in blocks:
        if not isinstance(block, dict):
            continue

        block_type = block.get("type")
        if block_type in ["paragraph", "quote"]:
            normalized.append({"type": block_type, "text": str(block.get("text") or "")})
        elif block_type == "code":
            normalized.append({
                "type": "code",
                "language": block.get("language") or "swift",
                "code": block.get("code") or "",
                "tokens": block.get("tokens"),
            })
        elif block_type == "image":
            normalized.append({"type": "image", "src": block.get("src") or "", "alt": block.get("alt") or ""})
        elif block_type == "video":
            normalized.append({"type": "video", "src": block.get("src") or "", "alt": block.get("alt") or ""})
        elif block_type == "link":
            normalized.append({"type": "link", "url": block.get("url") or "", "title": block.get("title")})

    return normalized


def post_summary(post: dict, site: dict) -> str:
    blocks = normalized_content_blocks(post)
    first_text = next((block for block in blocks if block.get("type") in ["paragraph", "quote"]), None)
    if first_text and first_text.get("text"):
        return first_text["text"]

    first_image = next((block for block in blocks if block.get("type") == "image"), None)
    if first_image:
        return first_image.get("alt") or "Photo post"

    first_video = next((block for block in blocks if block.get("type") == "video"), None)
    if first_video:
        return first_video.get("alt") or "Video post"

    return f'Post by {site["author_name"]}'


def post_url(post: dict, site: dict) -> str:
    return f'{site["url"]}/index.html?{urlencode({"post": post.get("id", "")})}'


# Related links keep feed entries separate while making the rest of a thread easy to find.
def thread_index(posts: list[dict]) -> dict:
    posts_by_id = {post.get("id"): post for post in posts if post.get("id")}
    roots = {post.get("id"): thread_root_id(post, posts_by_id) for post in posts if post.get("id")}
    threads: dict[str, list[dict]] = {}

    for post in posts:
        post_id = post.get("id")
        if not post_id:
            continue

        threads.setdefault(roots[post_id], []).append(post)

    return {root_id: thread_posts for root_id, thread_posts in threads.items() if len(thread_posts) > 1}


def thread_root_id(post: dict, posts_by_id: dict) -> str:
    current = post
    seen_ids = set()

    while parent_post_id(current) and parent_post_id(current) in posts_by_id and current.get("id") not in seen_ids:
        seen_ids.add(current.get("id"))
        current = posts_by_id[parent_post_id(current)]

    # Keep malformed cycles standalone, matching the browser renderer.
    return post.get("id", "") if current.get("id") in seen_ids else current.get("id") or post.get("id") or ""


def parent_post_id(post: dict) -> str:
    parent_id = post.get("parentId")
    return parent_id if isinstance(parent_id, str) else ""


def thread_links_html(post: dict, site: dict, threads: dict) -> str:
    post_id = post.get("id")
    thread_posts = next((items for items in threads.values() if any(item.get("id") == post_id for item in items)), [])
    related_posts = [item for item in thread_posts if item.get("id") != post_id]

    if not related_posts:
        return ""

    links = ", ".join(
        f'<a href="{attr_escape(post_url(related_post, site))}">{text_escape(post_summary(related_post, site))}</a>'
        for related_post in related_posts
    )
    return f'  <p>{text_escape(site.get("thread_label") or "Thread")}: {links}</p>'


# URL, metadata, and escaping helpers
def absolute_url(value: str, site: dict) -> str:
    if not value:
        return site.get("url") or "."

    parsed = urlparse(value)
    if parsed.scheme:
        return value

    base = f'{site.get("url") or "https://example.com"}/'
    return urljoin(base, value.lstrip("/"))


def replace_tag_content(source: str, tag: str, value: str) -> str:
    return re.sub(rf"<{re.escape(tag)}>[\s\S]*?</{re.escape(tag)}>", f"<{tag}>{value}</{tag}>", source)


def replace_meta_content(source: str, name: str, value: str) -> str:
    pattern = rf'(<meta name="{re.escape(name)}" content=")([^"]*)(">)'
    return re.sub(pattern, lambda match: f"{match.group(1)}{attr_escape(value)}{match.group(3)}", source)


def replace_alternate_title(source: str, feed_type: str, value: str) -> str:
    pattern = rf'(<link rel="alternate" type="{re.escape(feed_type)}" title=")([^"]*)(" href="[^"]+">)'
    return re.sub(pattern, lambda match: f"{match.group(1)}{attr_escape(value)}{match.group(3)}", source)


def replace_config_href(source: str, key: str, value: str) -> str:
    attribute = f"data-config-{key}"
    pattern = rf'(<link [^>]*{re.escape(attribute)}[^>]* href=")([^"]*)("[^>]*>)'
    return re.sub(pattern, lambda match: f"{match.group(1)}{attr_escape(value)}{match.group(3)}", source)


def read_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def without_trailing_slash(value: str) -> str:
    return str(value or "").rstrip("/")


def post_datetime(date_string: str) -> datetime:
    # Posts have a calendar date, not a posting time. Both feeds use noon UTC.
    return datetime.fromisoformat(f"{date_string or datetime.now().strftime('%Y-%m-%d')}T12:00:00+00:00")


def rss_date(date_string: str) -> str:
    return format_datetime(post_datetime(date_string), usegmt=True)


def json_date(date_string: str) -> str:
    return post_datetime(date_string).isoformat().replace("+00:00", "Z")


def text_escape(value: str) -> str:
    return escape(str(value or ""), quote=False)


def attr_escape(value: str) -> str:
    return escape(str(value or ""), quote=True)


def xml_escape(value: str) -> str:
    return escape(str(value or ""), quote=True)


def cdata_escape(value: str) -> str:
    return str(value).replace("]]>", "]]]]><![CDATA[>")


if __name__ == "__main__":
    main()
