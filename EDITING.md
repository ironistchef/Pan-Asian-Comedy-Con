# How to edit panasiancomedycon.com

You edit everything in **Pages CMS**, a free editor that saves straight to this GitHub repo. No code, no spreadsheet.

## Log in
1. Go to **https://app.pagescms.org** and click **Sign in with GitHub**.
2. Pick **ironistchef / Pan-Asian-Comedy-Con**, branch **main**.
3. The left menu shows **Pages, Events, People, Passes, Sponsors, Press, Site settings** and the media folders.

Every **Save** publishes. GitHub rebuilds the site and it's live in about a minute.

## Everyday edits
| I want to… | Go to |
|---|---|
| Add or change a show, workshop or panel | **Events** → Add / pick one. Set *Type*, *Day*, *Start time* (like `7:30 PM`), venue, ticket link. |
| Put something in the home carousel | Tick **Show in Featured carousel** on the event or pass. |
| Add a comedian, team or organizer | **People** → Add. Pick one or more *Categories*; they show up in every section for that category. |
| Hide something without deleting it | Untick **Show on site**. |
| Change a pass | **Passes**. *Ticket style* picks the Silver / Gold / Fire look. |
| Add a sponsor logo | **Sponsors** → Add, type the company name, upload the logo. Logos are toned to one color automatically, so any logo file works. |
| Turn on the GoFundMe button | **Pages** → Sponsors → the *Call to action* section → paste the link in **Button link**. It stays hidden until there's a link. |
| Post news or add a press mention | **Press** → Add. *News post* gets its own page (write it in *Full post*). *Press mention* links straight to the article (fill in *Publication* and *Link*). The newest 3 show on the home page. |
| Change the contact email or socials | **Pages** → Contact → *Contact details* section. |
| Hide the sponsor row at the bottom of pages | **Site settings** → untick *Show sponsor logos at the bottom of every page* (or tick *Hide the sponsor strip* on one page). |
| Change the menu, footer, or day colors | **Site settings**. |
| Switch between the two designs | **Site settings → Design direction**: *1 · Punk paper*, *2 · Sunny deadpan* or *3 · Zen surreal*. To preview without switching, add `?look=punk`, `?look=sunny` or `?look=zen` to any page address, or open `/compare.html` to see all of them side by side. Turn off *Show the design-direction switcher* once you've picked. |
| Re-theme the whole site | **Site settings → Theme color**: paste a hex code (like `#D7263D`). Every accent, button, tape strip and the red print offset on the logo follow it. If the new color is light, set *Text color on top of the theme color* to `#000000`. |
| Change the paper color | **Site settings → Page background (paper) color**. `#FFFFFF` gives plain white; the grain stays. |
| Change the scrolling tape on the home banner, or the red menu button | **Site settings → Scrolling tape** / **Menu button**. |
| Change the info bar under the home banner | **Pages → Home → Hero banner → Info bar**. |
| Upload photos | Use the image field's picker, or the **Graphics / Headshots / Uploads** media folders. |

One event entry feeds its card, the schedule and the carousel, so you only enter it once.

## Change the layout of a page
Open **Pages** → pick a page → **Sections**. Each section is a block:

- **Hero banner** – big (home: the logo, a scrolling tape and an info bar) or short banner (inner pages).
- **Featured carousel** – everything marked Featured.
- **Passes / tickets**
- **Event cards** – choose which types (Show, Workshop, Panel).
- **Schedule** – all events grouped by day, sorted by time.
- **People** – choose a category and Photo cards or Names list.
- **Sponsor logos** – logos with company names.
- **Call to action button** – a heading, a line of text and one big button (e.g. GoFundMe). Hidden until the link is filled in.
- **Contact details** – email plus any other links (Instagram, etc.).
- **Press and news list** – newest first; set *How many to show* for a short list.
- **Text** – free text with links and formatting.

Drag sections to reorder, use **+** to add one, the trash icon to remove one, or tick **Hide this section** to switch it off for now.
*Link name* lets the menu jump to a section: a section with link name `shows` is reached by `/#shows`.

## Add a new page
**Pages** → Add. Give it a title and a web address ending in `.html` (e.g. `/about.html`), add sections, save. Then add it to the menu in **Site settings → Menu links**.

## When something looks wrong
1. **Undo it.** On GitHub open the repo → **Commits**. Each save is one line. Open the bad one and click **Revert** (or re-edit the entry in Pages CMS).
2. **The site didn't update.** On GitHub open the **Actions** tab. A red ✗ means the last save broke the build; click it to read the message. Usually it's a typo in a field. Fix or revert it and the site rebuilds.
3. **A section is missing.** Check *Hide this section* on the page and *Show on site* on the entry. For People, check the person has the right *Category*.
4. **The schedule order is off.** Check the start time is written like `7:30 PM`, and the event has a *Day*.

## Where things live (for whoever helps you)
- `_site_pages/` – one file per page, listing its sections
- `_events/`, `_people/`, `_passes/`, `_sponsors/`, `_press/` – one file per entry
- `_data/settings.yml` – menu, footer, days
- `_includes/blocks/` – the HTML template for each section type
- `assets/` – styles, scripts, images
- `.pages.yml` – defines the forms you see in Pages CMS
