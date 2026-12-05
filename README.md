# Animated-Lower-Thrids
Animated Lower Thirds with dockable Control Panel - OBS Tool

With this tool you can use a control panel to add and change your own lower thirds on the fly. Feel free to customize. Basic knowledge of HTML, Javascript and CSS is required.
For communication between control panel and browser layer it use BroadcastChannel API.

1. Download the Zip file, unzip it.
2. See how to install and new features: https://youtu.be/tddMYWya7O0
3. See previus features: https://youtu.be/cQ0_1GwpwB0

Unfortunately, OBS doesn't support browser panels on macOs. It only works on Windows.

## Screen size, positions, themes, transitions and date
- **Set the OBS browser source to 1920 x 1080.** Everything is drawn on a 1920 px wide canvas and scaled to fit the source, so the positions stay glued to the edges of the screen.
- **Lower thirds positions** (picker in each Lower Third): top left / right, middle left / right, bottom left / center / right. Bottom center is available with styles 1, 2 and 4 (text-only and capsule looks are meant to sit low and centered, so the preacher's face stays visible). The screen center and the top center are not offered on purpose (they cover the speaker).
- **Transitions** (lists "Entrée" and "Sortie" at the bottom of each Lower Third settings, separate for each Lower Third): Classique (the original animation), Fondu, Montée, Descente, Glissement (from the edge of the screen, depending on the alignment), Rideau, Zoom, Rebond, Flou, Espacement, Machine à écrire, and three letter-by-letter transitions: **Cascade de lumière** (letters rise out of a blur one after another), **Révélation en ligne** (each letter is unmasked from the baseline) and **Pliage 3D** (letters unfold in perspective). The letter transitions work best with style 1 (text only). The entrance and the exit can be different. Duration follows the "in-out" time (about 30 % of it, between 0.4 s and 2 s). To add one, write its keyframes in `style-source.css` (section "TRANSITIONS"), add its name to `FX_LIST` in `browser-source.html` and an `<option>` to the two lists of each Lower Third.
- **Date** (Date Display panel): four corners only, adjustable margins. The text is built from the fields **Texte** (e.g. `Service de Prière`), **Lien** (e.g. `du`) and the chosen **Format** (`03/12/2026`, `03/12/26`, `03.12.2026`, `3 décembre 2026`, `Jeudi 3 décembre 2026`, `3 déc. 2026`; the 1st is written `1er`). Write `{jour}` in the text to insert the weekday. **Style** chooses the look: Une ligne (`Service de Prière du 03/12/2026`), Deux lignes, Calendrier (day / month tile), Pastille (label on an accent color) or Date seule. The **Accent** color is used by the bar, the tile and the pastille.
- **Themes** (panel at the top of the control panel, `common/js/themes.js`): Classique, Aurore, Or royal, Néon, Vitrail, Éditorial, Aube, Journal, Finance, Cinéma, Verre, Sport, Ciel. A theme only changes the look (style, colors, font, border, corners, shadow, caps / bold, transitions and the date style). It never changes position, margins, size, logo or texts, and can be applied to Lower Third 1, 2 and/or the date. Add your own by adding an entry to `ALT_THEMES`. Cinéma Lumière / Ligne / Pliage are the text-only Cinéma look with the three letter transitions; Capsule Doré / Océan / Ardoise use style 4.
- **Style 4 – Capsule** (inspired by broadcast lower thirds): a long rounded bar (**Clr 1**) with a lighter segment (**Clr 2**) and a pill holding the name (**Clr 3**); the info text sits on the bar and the logo at its end. It grows from the left (or right) and retracts on exit. The bar length is set by `--cap-len` (default 1250px) in `style-source.css`.
- **Style 5 – Titre TV** (copied from a broadcast lower third): a gradient veil across the bottom of the screen (**Clr 1**), a small label (the *Info* line) above a bold uppercase name, and a thin glowing line below (**Clr 2**). The text is always centered; use bottom center and a size around 55. Entrance: the veil fades in, the line rises from the bottom, then the text fades in while rising slightly; the exit is the same in reverse. Themes: Titre TV Bleu / Rouge / Or / Noir.
- **Logo TV** (own block in the panel, below Date Display): import the station logo (any image, kept inside the panel, reduced to 600 px), choose its corner (top left / right, bottom left / right), size (% of the screen width), opacity, margins, entrance / exit transition (Fondu, Glissement, Zoom, Montée, Descente, Flou, Rebond, Rideau, Pivot 3D) and duration. While a Lower Third is shown the logo leaves with its exit transition, and comes back when the title goes away (checkbox "Masquer le logo pendant qu'un titre est affiché").
- **Control panel layout**: the panel now follows the width of the OBS dock (no more fixed 330 px), each block is a card with its own accent color (blue = Lower Third 1, purple = Lower Third 2, amber = Date). The theme picker lives inside **Main settings** (open it with the + to show it) and stays hidden otherwise.
- **Font size** goes up to 100 for the Lower Thirds and the date. Preview images of every theme are in `themes-preview/`.

This project is based on Lower thirds in HTML/CSS https://obsproject.com/forum/resources/lower-thirds-in-html-css.928/, and Animated lower thirds with control panel https://obsproject.com/forum/resources/animated-lower-thirds-with-control-panel.922/.


I am a designer and my scripting knowledge is few. I made this tool (Frankenststool) because I needed it and I want to share it. You are welcome to improve it. I am aware that many parts of the code can make any expert cry. I'm really sorry :P


## Donations.
If you like the extension and you want to support the development - please consider to donate by [Paypal](https://paypal.me/noealdac). Any donations are greatly appreciated.

## License.
The Animated Lower Thirds source code is made available under the [MIT license](https://github.com/noeal-dac/Animated-Lower-Thrids/blob/master/LICENSE).
