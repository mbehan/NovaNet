# Rounded Corners And Shadows

A few settings in `config.json` shape every corner and shadow on your website:

```json
{
  "theme": {
    "radiusScale": 0.5,
    "shadowScale": 1.5,
    "shadowColor": "rgba(60, 20, 120, 0.4)",
    "shadowDirection": 135
  }
}
```

Leaving a setting out, or giving it an unusable value, gives the standard appearance.

## Rounded Corners

`theme.radiusScale` makes all corners more or less round. `0` gives square corners, `1` is the standard rounding and `2` is twice as round. Use a plain number, without quotes. Values from `0` to `2` suit the standard layout.

Cards, photos, emoji tiles, media, link previews and code keep their relative rounding. Buttons and badges have fully rounded ends at `1` and above, and get squarer in proportion below it. The round play badge on videos does not change.

## Shadows

Three settings apply to every shadow:

| Setting | What it does | Standard value |
| --- | --- | --- |
| `theme.shadowScale` | Size. Distance and softness change together: `0` removes shadows and `2` doubles them. Values from `0` to `2` suit the standard layout. | `1` |
| `theme.shadowColor` | Any CSS colour. Its opacity sets the strength of the strongest shadow, and lighter shadows use a fixed share of it. | `rgba(0, 0, 0, 0.28)` |
| `theme.shadowDirection` | The direction shadows fall, in degrees clockwise. `0` is up, `90` is right, `180` is down and `270` is left. | `180` |

Larger surfaces keep larger shadows, and post cards keep their stronger shadow on hover. `features.postHoverShadow: false` turns off that hover change.

## Setting Individual Corners And Shadows

For finer control, edit `config.json` by hand and add values to `theme.radii` or `theme.shadows`. A value you set there is used exactly as written. It replaces the automatic value and does not change with the shared settings. Values you leave out remain automatic. Delete a value to return it to automatic. An empty or invalid value is ignored.

Here every corner is less rounded except on photos, videos and code blocks, and the profile panel has no shadow:

```json
{
  "theme": {
    "radiusScale": 0.5,
    "radii": {
      "media": "18px"
    },
    "shadows": {
      "surface": "none"
    }
  }
}
```

### Corners

Values are CSS border-radius strings, such as `24px`. `"0"` gives square corners and `999px` normally gives a pill shape.

| Key in `theme.radii` | Where it is used | Default at scale 1 |
| --- | --- | --- |
| `card` | Profile panel and post cards. Follow-up cards use 75% of it. | `24px` |
| `profilePhoto` | Profile photo | `26px` |
| `emoji` | Post emoji tiles. Follow-up tiles use 60% of it. | `20px` |
| `media` | Photos, videos, galleries and code blocks | `18px` |
| `linkPreview` | Link-preview cards | `16px` |
| `linkPreviewImage` | Images inside link previews | `12px` |
| `control` | Buttons and badges | Fully rounded. Below scale 1, `1.25em` multiplied by the scale. |

### Shadows

Values are CSS box-shadow strings, including their colours. Separate several layers with commas, or use `none` for no shadow.

| Key in `theme.shadows` | Where it is used | Standard shadow |
| --- | --- | --- |
| `surface` | Profile panel | `0 24px 60px rgba(0, 0, 0, 0.28)` |
| `post` | Post cards | `0 12px 0 rgba(0, 0, 0, 0.16), 0 26px 48px rgba(0, 0, 0, 0.18)` |
| `postHover` | Post cards on hover | `0 18px 0 rgba(0, 0, 0, 0.13), 0 34px 58px rgba(0, 0, 0, 0.28)` |
| `content` | Profile photo, follow-ups, code blocks and play badges | `0 8px 18px rgba(0, 0, 0, 0.16)` |

## Client Editing Requirements

Clients that support configuration editing MUST offer one rounded-corner control and one set of shadow controls. Individual corners and shadows are intended for hand editing, so clients need not offer controls for them. Section 8.4 of the [client specification](../CLIENT_APPLICATION_SPEC.md#84-theme-settings) has the full requirements.

## Moving From 0.9.x

Your website keeps its current corners and shadows without any config changes. Earlier starters listed every individual corner and shadow, and those saved values do not follow the shared settings. To use the shared settings, remove the values you have not customised from `theme.radii` and `theme.shadows`. If nothing else remains in one of those groups, remove the group too.

The earlier starter values for `theme.shadows` are the standard shadows in the table above. For `theme.radii` they are the defaults in the corners table, with `999px` for `control`. Removing a matching value leaves the appearance unchanged until you change a shared setting.

Adopt the 1.0.0 `script.js` and `style.css` together. No HTML, post-data or feed changes are needed. Custom stylesheets that read the existing corner and shadow properties, such as `--radius` and `--post-shadow`, continue to work.
