#!/usr/bin/env python3
"""Apply config.json to the page header and rebuild both feeds from posts.json.

Run from any directory with Python 3. The default is site/; use --site-dir demo for the examples.
No extra packages are needed; clients will eventually replace this helper.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
from collections import Counter
from datetime import datetime, timezone
from email.utils import format_datetime
from html import escape
from itertools import groupby
from pathlib import Path
from urllib.parse import urlencode, urljoin, urlparse


SITE_ROOT = Path(__file__).resolve().parent.parent / "site"
CODE_TOKEN_TYPES = {
    "keyword", "call", "property", "type", "string", "number",
    "comment", "dotAccess", "preprocessing",
}
# The flat grammar uses ASCII whitespace and LF/CR expression boundaries.
MARKDOWN_WHITESPACE = "\t\n\v\f\r "
POST_DATA_FORMAT = 1
POSTS_PER_PAGE = 20
POST_CHUNK_BYTES = 128 * 1024


def main() -> None:
    global SITE_ROOT
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site-dir", type=Path, default=SITE_ROOT,
                        help="Directory containing index.html, config.json, and posts.json")
    parser.add_argument("--prepare-post-data", action="store_true",
                        help="Enable optional prepared post files for faster browsing")
    options = parser.parse_args()
    SITE_ROOT = options.site_dir.resolve()

    missing = [name for name in ["index.html", "config.json", "posts.json"]
               if not (SITE_ROOT / name).is_file()]
    if missing:
        parser.error(f"Missing site files in {SITE_ROOT}: {', '.join(missing)}. "
                     "See MANUAL_EDITING.md for setup, or use --site-dir demo.")

    config = read_json(SITE_ROOT / "config.json")
    posts = read_json(SITE_ROOT / "posts.json")
    if (SITE_ROOT / "pages.json").is_file():
        problem = page_problem(read_json(SITE_ROOT / "pages.json"))
        if problem:
            parser.error(f"pages.json: {problem} See docs/pages.md.")

    apply_config(config)
    generate_feeds(config, posts)

    print("Updated site metadata and feeds.")
    if options.prepare_post_data or any(
        (SITE_ROOT / name).exists() for name in ("posts-first-page.json", "posts-index.json")
    ):
        prepare_post_data(posts)
        print("Updated optional prepared post files.")


# Pages need no generated output. Explain mistakes the website would otherwise hide.
def page_problem(pages) -> str:
    if not isinstance(pages, list) or not all(isinstance(page, dict) for page in pages):
        return "The file must contain an array of pages."
    seen = set()
    for number, page in enumerate(pages, 1):
        page_id = page.get("id")
        if not isinstance(page_id, str) or not re.fullmatch(r"[a-z][a-z0-9-]*", page_id):
            return (f"Page {number} needs an id that starts with a letter and uses only "
                    "lowercase letters, numbers and hyphens.")
        if page_id in seen:
            return f"More than one page has the id {page_id}."
        seen.add(page_id)
        if not isinstance(page.get("title"), str) or not page["title"].strip():
            return f"The page {page_id} needs a title."
        if not isinstance(page.get("content"), list) or not page["content"]:
            return f"The page {page_id} needs at least one content block."
        if not isinstance(page.get("listed", False), bool):
            return f"The page {page_id} needs true or false for listed."
    return ""


# The browser keeps presentation in script.js. These files contain only post data.
def prepare_post_data(posts: list[dict]) -> None:
    ordered = sorted(posts, key=lambda post: not post.get("pinned", False))
    by_id = {post["id"]: post for post in ordered}
    positions = {post["id"]: index for index, post in enumerate(ordered)}
    if len(by_id) != len(ordered) or any(not isinstance(post_id, str) or not post_id for post_id in by_id):
        raise ValueError("Prepared post files need unique, non-empty string post IDs.")

    by_root = {}
    for post in ordered:
        root = thread_root_id(post, by_id)
        by_root.setdefault(root, []).append(post)
    groups = list(by_root.values())
    for group in groups:
        group.sort(key=lambda post: (thread_depth(post, by_id), positions[post["id"]]))
    groups.sort(key=lambda group: not any(post.get("pinned") for post in group))

    previews = [[preview_post(post) for post in group] for group in groups]
    folder = SITE_ROOT / "posts-data"
    folder.mkdir(exist_ok=True)
    preview_chunks = prepare_chunks(folder, previews)
    detail_chunks = prepare_chunks(folder, groups)
    chunks = list(dict.fromkeys(preview_chunks + detail_chunks))
    chunk_indices = {key: index for index, key in enumerate(chunks)}
    index = {
        "formatVersion": POST_DATA_FORMAT,
        "order": [post["id"] for post in ordered],
        "chunks": chunks,
        "groups": [{
            "ids": [post["id"] for post in group],
            "icons": list(dict.fromkeys(post["emoji"] for post in group if post.get("emoji"))),
            "preview": chunk_indices[preview_chunks[offset]],
            "detail": chunk_indices[detail_chunks[offset]],
        } for offset, group in enumerate(groups)],
    }
    # Most used first, counting a thread once. Ties keep feed order.
    icon_counts = Counter(icon for group in index["groups"] for icon in group["icons"])
    first_page = {
        "formatVersion": POST_DATA_FORMAT,
        "total": len(groups),
        "icons": [icon for icon, _ in icon_counts.most_common()],
        "groups": [
            [dict(post, position=positions[post["id"]]) for post in group]
            for group in previews[:POSTS_PER_PAGE]
        ],
    }
    (SITE_ROOT / "posts-index.json").write_bytes(compact_json(index))
    (SITE_ROOT / "posts-first-page.json").write_bytes(compact_json(first_page))


def thread_depth(post: dict, posts_by_id: dict) -> int:
    seen = set()
    while parent_post_id(post) in posts_by_id and post["id"] not in seen:
        seen.add(post["id"])
        post = posts_by_id[parent_post_id(post)]
    return len(seen)


def compact_json(value) -> bytes:
    return (json.dumps(value, ensure_ascii=False, separators=(",", ":"), sort_keys=True) + "\n").encode("utf-8")


def prepare_chunks(folder: Path, groups: list[list[dict]]) -> list[str]:
    references = []
    pending = []
    pending_size = 0
    pending_groups = 0

    def flush() -> None:
        data = compact_json({"formatVersion": POST_DATA_FORMAT, "posts": pending})
        key = hashlib.sha256(data).hexdigest()
        path = folder / f"{key}.json"
        if not path.is_file() or path.read_bytes() != data:
            path.write_bytes(data)
        references.extend([key] * pending_groups)

    for group in groups:
        group_size = len(compact_json(group))
        if pending and (pending_size + group_size > POST_CHUNK_BYTES or pending_groups >= POSTS_PER_PAGE):
            flush()
            pending = []
            pending_size = 0
            pending_groups = 0
        pending.extend(group)
        pending_size += group_size
        pending_groups += 1

    if pending:
        flush()
    return references


PREVIEW_BLOCK_FIELDS = {
    "paragraph": ("text",),
    "quote": ("text",),
    "image": ("src", "alt", "caption"),
    "video": ("poster", "alt", "caption"),
    "link": ("url", "title", "description", "site", "image"),
    "code": ("code", "language", "label", "tokens"),
}


def preview_post(post: dict) -> dict:
    supported = [block for block in post["content"]
                 if isinstance(block, dict) and block.get("type") in PREVIEW_BLOCK_FIELDS]
    blocks = [
        {key: block[key] for key in ("type", *PREVIEW_BLOCK_FIELDS[block["type"]]) if key in block}
        for block in supported
    ]
    for block in blocks:
        if "caption" in block:
            block["caption"] = media_caption(block["caption"])
    photo = len(blocks) == 1 and blocks[0]["type"] in ("image", "video")
    record = {key: post[key] for key in ("id", "date", "emoji", "pinned") if key in post}
    chosen = [block for block, source in zip(blocks, supported) if source.get("preview") is True]
    if chosen:
        record["preview"] = {
            "blocks": custom_preview_blocks(chosen), "custom": True,
            "photo": photo, "clipped": len(chosen) < len(blocks),
        }
        return record

    text_blocks = [block for block in blocks if block["type"] in ("paragraph", "quote")]
    other_types = {block["type"] for block in blocks if block["type"] not in ("paragraph", "quote")}
    one_media_type = other_types in ({"image"}, {"video"})
    full = (
        len(blocks) == 1 or (not other_types and len(text_blocks) <= 1)
        or (len(text_blocks) == 1 and (
            one_media_type or other_types == {"link"} or (len(blocks) == 2 and other_types == {"code"})
        ))
    )
    code_blocks = [block for block in blocks if block["type"] == "code"]
    code_policy = post.get("previewCode")
    hide_code = code_policy is False or isinstance(code_policy, str) and code_policy.lower() == "none"
    visible = [block for block in blocks if not hide_code or block["type"] != "code"] if full else text_blocks[:1]
    if not full and not hide_code and len(code_blocks) == 1:
        visible += code_blocks

    images = [block for block in blocks if block["type"] == "image" and block.get("src")]
    image_policy = post.get("previewImages")
    image_policy = image_policy.lower() if isinstance(image_policy, str) else ""
    if image_policy not in {"all", "first", "none"}:
        image_count = sum(block["type"] == "image" for block in blocks)
        auto_gallery = image_count > 1 and other_types == {"image"} and len(text_blocks) <= 1
        image_policy = "all" if auto_gallery else "first"
    if image_policy == "none":
        images = []
    elif image_policy == "first":
        images = images[:1]

    sources = {image["src"] for image in images}
    gallery = gallery_block(images) if len(images) > 1 else None
    result = []
    included_gallery = False
    for block in visible:
        if block["type"] != "image":
            result.append(block)
        elif block.get("src") in sources:
            if not gallery:
                result.append(block)
            elif not included_gallery:
                result.append(gallery)
                included_gallery = True
    if gallery and not included_gallery:
        result.append(gallery)
    elif len(images) == 1 and not any(block["type"] == "image" for block in visible):
        result.append(images[0])

    if not photo:
        # Automatic previews display captions only on single-media cards.
        result = [{key: value for key, value in block.items() if key != "caption"} for block in result]
    record["preview"] = {"blocks": result, "photo": photo, "clipped": not full or (hide_code and bool(code_blocks))}
    return record


# Show every chosen block in post order. Neighbouring images without captions share a grid.
def custom_preview_blocks(chosen: list[dict]) -> list[dict]:
    result = []
    for in_grid, run in groupby(chosen, lambda block: block["type"] == "image" and not block.get("caption")):
        images = list(run)
        if in_grid and len(images) > 1:
            images = [gallery_block(images)]
        result.extend(images)
    return result


def gallery_block(images: list[dict]) -> dict:
    return {
        "type": "gallery",
        "count": len(images),
        "images": [{"src": image.get("src") or "", "alt": image.get("alt") or ""} for image in images[:4]],
    }


# Labels shared with generated metadata/feeds; keep these defaults in sync with script.js.
DEFAULT_LABELS = {
    "thread": "Thread",
    "video": "Video",
    "photoPost": "Photo post",
    "videoPost": "Video post",
    "postBy": "Post by {author}",
    "rssTitle": "{title} RSS",
    "jsonFeedTitle": "{title} JSON Feed",
}


# Omitted fixed settings match the starter and browser; explicit empty values survive.
# Keep this standalone helper's output subset in sync with the versioned reference.
OUTPUT_DEFAULTS = {
    "site": {
        "title": "Your site name",
        "description": "Your home on the internet.",
        "url": "https://example.com",
        "language": "en-IE",
    },
    "profile": {
        "name": "Your name here",
        "handle": "",
        "bio": "A little about you can go here.",
    },
    "assets": {
        "favicon32": "assets/site/favicons/favicon-32.png",
        "favicon16": "assets/site/favicons/favicon-16.png",
        "appleTouchIcon": "assets/site/favicons/apple-touch-icon.png",
        "shortcutIcon": "assets/site/favicons/favicon.ico",
    },
    "theme": {
        "palette": "confetti",
        "fontStylesheet": "https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700;800;900&display=swap",
    },
}


# Page background of each theme.palette in the renderer, for the browser's theme colour.
PALETTE_PAGE_BACKGROUNDS = {
    "confetti": "#292a2b",
    "midnight": "#0f1830",
    "forest": "#17231c",
    "ember": "#251a17",
    "arcade": "#130d24",
    "graphite": "#111213",
    "linen": "#f6f0e4",
    "seaside": "#e8f4f8",
    "meadow": "#eff5e6",
    "blossom": "#fdf0f3",
    "sherbet": "#fff6df",
    "gallery": "#ffffff",
}


def with_output_defaults(config: dict) -> dict:
    """Resolve missing output settings without filling or changing the saved config."""
    def merge(defaults: dict, saved: dict) -> dict:
        result = dict(defaults)
        for key, value in saved.items():
            if isinstance(defaults.get(key), dict) and isinstance(value, dict):
                result[key] = merge(defaults[key], value)
            else:
                result[key] = value
        return result
    return merge(OUTPUT_DEFAULTS, config)


def label_text(labels: dict, key: str, values: dict | None = None) -> str:
    configured = labels.get(key)
    template = configured if isinstance(configured, str) and configured else DEFAULT_LABELS.get(key, "")
    values = values or {}
    return re.sub(r"\{([A-Za-z][A-Za-z0-9]*)\}",
                  lambda match: str(values[match[1]]) if match[1] in values else match[0], template)


# Page metadata and generated feeds
def apply_config(config: dict) -> None:
    """Update marked settings in index.html, leaving the rest of the page alone."""
    config = with_output_defaults(config)
    index_path = SITE_ROOT / "index.html"
    html = index_path.read_text(encoding="utf-8")

    site_title = config.get("site", {}).get("title") or OUTPUT_DEFAULTS["site"]["title"]
    site_description = config.get("site", {}).get("description") or ""
    site_language = config.get("site", {}).get("language") or OUTPUT_DEFAULTS["site"]["language"]
    theme = config.get("theme", {})
    palette_background = PALETTE_PAGE_BACKGROUNDS.get(theme.get("palette")) or PALETTE_PAGE_BACKGROUNDS["confetti"]
    theme_color = theme.get("colors", {}).get("pageBackground") or palette_background
    font_stylesheet = config.get("theme", {}).get("fontStylesheet") or "data:text/css,"
    assets = config.get("assets", {})

    html = re.sub(r'<html lang="[^"]*">', f'<html lang="{attr_escape(site_language)}">', html)
    html = replace_tag_content(html, "title", text_escape(site_title))
    html = replace_meta_content(html, "description", site_description)
    html = replace_meta_content(html, "theme-color", theme_color)
    labels = config.get("labels") or {}
    html = replace_alternate_title(html, "application/rss+xml", label_text(labels, "rssTitle", {"title": site_title}))
    html = replace_alternate_title(html, "application/feed+json", label_text(labels, "jsonFeedTitle", {"title": site_title}))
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
    config = with_output_defaults(config)
    site = config.get("site", {})
    profile = config.get("profile", {})
    return {
        "title": site.get("title") or OUTPUT_DEFAULTS["site"]["title"],
        "author_name": profile.get("name") or profile.get("handle") or OUTPUT_DEFAULTS["profile"]["name"],
        "url": without_trailing_slash(site.get("url") or ""),
        "description": site.get("description") or profile.get("bio") or "",
        "language": site.get("language") or OUTPUT_DEFAULTS["site"]["language"],
        "labels": config.get("labels") or {},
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
        return "  " + post_markdown_html(str(block.get("text") or ""), site)

    if block_type == "quote":
        return f'  <blockquote>{paragraph_text_html(block.get("text", ""), site)}</blockquote>'

    if block_type == "image":
        src = absolute_url(block.get("src", ""), site)
        alt = block.get("alt", "")
        return media_caption_html(block, f'<img src="{attr_escape(src)}" alt="{attr_escape(alt)}">')

    if block_type == "video":
        src = absolute_url(block.get("src", ""), site)
        label = block.get("alt") or label_text(site.get("labels", {}), "video")
        return media_caption_html(block, f'<a href="{attr_escape(src)}">{text_escape(label)}</a>')

    if block_type == "link" and block.get("url"):
        label = block.get("title") or block.get("url")
        return f'  <p><a href="{attr_escape(block.get("url"))}">{text_escape(label)}</a></p>'

    if block_type == "code":
        language = block.get("language") or ""
        language_class = f' class="language-{attr_escape(language)}"' if language else ""
        return f'  <pre><code{language_class}>{code_content_html(block)}</code></pre>'

    return ""


def media_caption(value) -> str:
    return value if isinstance(value, str) and value.strip() else ""


def media_caption_html(block: dict, media: str) -> str:
    caption = media_caption(block.get("caption"))
    if not caption:
        return f"  <p>{media}</p>"
    caption_html = text_escape(caption).replace("\r\n", "\n").replace("\n", "<br>")
    return f"  <figure>{media}<figcaption>{caption_html}</figcaption></figure>"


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


def post_markdown_html(source: str, site: dict) -> str:
    """Render headings and flat lists within a paragraph's literal source."""
    marker = re.compile(r"(#{1,6}|[-+*]|[0-9]{1,9}\.)[ \t]+([^ \t\r][^\r]*)")
    blank = re.compile(r"[ \t]*")
    blocks = []
    text = []
    list_tag = None
    list_start = ""
    items = []
    has_structure = False

    def flush():
        nonlocal list_tag
        if list_tag:
            blocks.append(f"<{list_tag}{list_start}>{''.join(items)}</{list_tag}>")
            items.clear()
            list_tag = None
        while text and blank.fullmatch(text[-1]):
            text.pop()
        if text:
            blocks.append("<p>" + paragraph_text_html("\n".join(text), site) + "</p>")
            text.clear()

    for line in source.replace("\r\n", "\n").split("\n"):
        match = marker.fullmatch(line)
        if not match:
            if list_tag:
                flush()
            if text or not blank.fullmatch(line):
                text.append(line)
            continue

        has_structure = True
        prefix, label = match.groups()
        label = inline_markdown_html(label, site)
        if prefix.startswith("#"):
            flush()
            tag = f"h{len(prefix)}"
            blocks.append(f"<{tag}>{label}</{tag}>")
            continue

        tag = "ol" if prefix.endswith(".") else "ul"
        if list_tag != tag:
            flush()
            list_tag = tag
            start = int(prefix[:-1]) if tag == "ol" else 1
            list_start = f' start="{start}"' if start != 1 else ""
        items.append(f"<li>{label}</li>")

    if not has_structure:
        return f"<p>{paragraph_text_html(source, site)}</p>"
    flush()
    return "\n  ".join(blocks)


def paragraph_text_html(value: str, site: dict) -> str:
    return inline_markdown_html(str(value or ""), site).replace("\r\n", "\n").replace("\n", "<br>\n  ")


def inline_markdown_html(value: str, site: dict) -> str:
    """Consume flat expressions before emitting escaped HTML; never recurse."""
    source = str(value or "")
    html = []
    text = []
    index = 0

    def flush_text() -> None:
        html.append(text_escape("".join(text)))
        text.clear()

    while index < len(source):
        character = source[index]
        if character == "\\" and is_escapable_markdown_character(source[index + 1:index + 2]):
            text.append(source[index + 1])
            index += 2
            continue

        image = source[index:index + 2] == "!["
        expression = None
        if image or character == "[":
            expression = parse_markdown_link(source, index + int(image))
        elif character in "`*":
            expression = parse_markdown_delimited(source, index, character)

        if expression is None:
            text.append(character)
            index += 1
            continue
        if image or expression["type"] == "text":
            text.append(source[index:expression["end_index"]] if image else expression["text"])
        else:
            flush_text()
            content = text_escape(expression["text"])
            if expression["type"] == "code":
                html.append(f"<code>{content}</code>")
            elif expression["type"] == "emphasis":
                html.append(f"<em>{content}</em>")
            elif expression["type"] == "strong":
                html.append(f"<strong>{content}</strong>")
            elif expression["type"] == "strongEmphasis":
                html.append(f"<strong><em>{content}</em></strong>")
            else:
                href = expression["href"]
                target = ' target="_blank" rel="noopener noreferrer"' if re.match(r"^https?://", href, re.IGNORECASE) else ""
                html.append(f'<a href="{attr_escape(feed_href(href, site))}"{target}>{content}</a>')
        index = expression["end_index"]

    flush_text()
    return "".join(html)


def literal_markdown_expression(source: str, start: int, end: int) -> dict:
    return {"type": "text", "text": source[start:end], "end_index": end}


def markdown_delimiter_end(source: str, start: int, marker: str) -> int:
    while source[start:start + 1] == marker:
        start += 1
    return start


def parse_markdown_delimited(source: str, start: int, marker: str) -> dict:
    opening_end = markdown_delimiter_end(source, start, marker)
    width = opening_end - start
    index = opening_end
    text = []
    kind = ("code" if width == 1 else None) if marker == "`" else {
        1: "emphasis", 2: "strong", 3: "strongEmphasis"
    }.get(width)
    valid = kind is not None
    while index < len(source) and source[index] not in "\r\n":
        character = source[index]
        if marker == "*" and character == "\\" and is_escapable_markdown_character(source[index + 1:index + 2]):
            text.append(source[index + 1])
            index += 2
        elif character == marker:
            end = markdown_delimiter_end(source, index, marker)
            if end - index == width:
                content = "".join(text)
                valid = valid and bool(content) and (marker == "`" or (
                    content[0] not in MARKDOWN_WHITESPACE and content[-1] not in MARKDOWN_WHITESPACE
                ))
                return ({"type": kind, "text": content, "end_index": end}
                        if valid else literal_markdown_expression(source, start, end))
            valid = False
            text.append(source[index:end])
            index = end
        elif marker == "*" and character in "`[":
            # Inner expressions are opaque, including any stars they contain.
            inner = (parse_markdown_delimited(source, index, "`") if character == "`"
                     else parse_markdown_link(source, index))
            valid = False
            text.append(source[index:inner["end_index"]])
            index = inner["end_index"]
        else:
            text.append(character)
            index += 1
    return literal_markdown_expression(source, start, index)


def read_markdown_brackets(source: str, start: int, opening: str, closing: str) -> dict:
    index = start + 1
    depth = 1
    text = []
    nested = False
    while index < len(source) and source[index] not in "\r\n":
        character = source[index]
        index += 1
        if character == "\\" and is_escapable_markdown_character(source[index:index + 1]):
            text.append(source[index])
            index += 1
            continue
        if character == opening:
            depth += 1
            nested = True
        elif character == closing:
            depth -= 1
            if depth == 0:
                return {"text": "".join(text), "nested": nested, "closed": True, "end_index": index}
        text.append(character)
    return {"text": "".join(text), "nested": nested, "closed": False, "end_index": index}


def parse_markdown_link(source: str, start: int) -> dict:
    label = read_markdown_brackets(source, start, "[", "]")
    if not label["closed"] or source[label["end_index"]:label["end_index"] + 1] != "(":
        return literal_markdown_expression(source, start, label["end_index"])
    destination = read_markdown_brackets(source, label["end_index"], "(", ")")
    href = destination["text"].strip(MARKDOWN_WHITESPACE)
    if (not destination["closed"] or label["nested"] or not label["text"].strip(MARKDOWN_WHITESPACE)
            or any(character in MARKDOWN_WHITESPACE for character in href) or not is_safe_markdown_href(href)):
        return literal_markdown_expression(source, start, destination["end_index"])
    return {"type": "link", "text": label["text"], "href": href, "end_index": destination["end_index"]}


def feed_href(href: str, site: dict) -> str:
    # Readers open feeds away from the website, so local links need its full URL.
    if href.startswith("/"):
        return absolute_url(href, site)
    return href


def is_safe_markdown_href(value: str) -> bool:
    return bool(re.match(r"^(https?://|mailto:|/(?!/)|#)", value or "", re.IGNORECASE | re.ASCII))


def is_escapable_markdown_character(value: str) -> bool:
    return value in ["*", "`", "[", "]", "(", ")", "\\"]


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
                "language": block.get("language") or "",
                "code": block.get("code") or "",
                "tokens": block.get("tokens"),
            })
        elif block_type == "image":
            normalized.append({"type": "image", "src": block.get("src") or "", "alt": block.get("alt") or "", "caption": media_caption(block.get("caption"))})
        elif block_type == "video":
            normalized.append({"type": "video", "src": block.get("src") or "", "alt": block.get("alt") or "", "caption": media_caption(block.get("caption"))})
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
        return first_image.get("alt") or label_text(site.get("labels", {}), "photoPost")

    first_video = next((block for block in blocks if block.get("type") == "video"), None)
    if first_video:
        return first_video.get("alt") or label_text(site.get("labels", {}), "videoPost")

    return label_text(site.get("labels", {}), "postBy", {"author": site["author_name"]})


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
    return f'  <p>{text_escape(label_text(site.get("labels", {}), "thread"))}: {links}</p>'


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
