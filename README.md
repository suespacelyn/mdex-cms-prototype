# MDEX CMS prototype

Clickable prototype of the MDEX CMS for digital exhibitions. Plain HTML, CSS and JavaScript with sample data: no build step, no backend.

## Run it

You need Python 3.

```bash
python3 serve.py
```

Then open http://localhost:4196/. The page reloads by itself when you save a file.

Open it through `serve.py`, not by double-clicking `index.html`: the server adds the page's doctype and character set.

## Where things are

- `index.html` loads every file in `css/` and `js/`. The order matters, as later scripts extend earlier ones.
- `js/` holds the content and behaviour, `css/` the styles. The other folders hold images, icons and clips.
- `README.txt` describes every file and where to edit what.
- The round gear at the bottom right opens the Component sheet, which lists every component with its class name.

Edits are saved in your own browser. To start fresh, use the gear, then Demo settings, then Reset demo data.
