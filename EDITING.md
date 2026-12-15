# How to edit panasiancomedycon.com

You edit everything in **Pages CMS**, a free editor that saves straight to this GitHub repo. No code, no spreadsheet.

## Log in
1. Go to **https://app.pagescms.org** and click **Sign in with GitHub**.
2. Pick **ironistchef / Pan-Asian-Comedy-Con**, branch **main**.
3. The left menu shows **Pages, Events, People, Passes, Sponsors, Press, Site settings** and the media folders.

Pages on the site: Home, Workshops, Panels, Schedule, Performers, Sponsors, Press, Gallery, About, Contact.

Every **Save** publishes. GitHub rebuilds the site and it's live in about a minute.

## Everyday edits
| I want to… | Go to |
|---|---|
| Add or change a show, workshop or panel | **Events** → Add / pick one. Set *Type* (Show, Workshop or Panel), *Day*, *Start time* (like `7:30 PM`), venue, price and the Eventbrite link. |
| Give an event a poster | **Events** → the event → **Poster** (a tall image, about 4×5). It shows in the poster carousels. If empty, the normal *Image* is used. |
| Add a workshop teacher or panel moderator | **Events** → the workshop/panel → *Teacher / panelist name, photo, bio*. They show on the Workshops and Panels pages. |
| Put something in the home Featured carousel | Tick **Show in Featured carousel** on the event or pass. |
| Add a performer or organizer | **People** → Add. Pick one or more *Categories* (Headliner, Stand-Up, Team, Solo, Stand-Up Feature, Organizer, Special Thanks). Fill in *Title*, *Photo*, a short *Bio blurb*, and any social links (Instagram, TikTok, X, YouTube, Website). Icons only show for links you fill in. |
| Hide something without deleting it | Untick **Show on site**. |
| Change a pass | **Passes**. Set *Price*, the small text after it (e.g. `+ fees`), the Eventbrite *Buy link*, and *Ticket style* (Silver / Gold / Fire). With no link the button says "On sale soon". |
| Add a sponsor logo | **Sponsors** → Add, type the company name, upload the logo. Logos are toned to one color automatically, so any logo file works. |
| Turn on the GoFundMe button | **Pages** → Sponsors → the *Call to action* section → paste the link in **Button link**. It stays hidden until there's a link. |
| Post news or add a press mention | **Press** → Add. Choose **When someone clicks it**: *Open as a page on our site* (write the article in *Full article*) or *Link out* (fill in *Publication* and *Link*). The newest 3 show on the home page. |
| Add photos to the Gallery | **Pages** → Gallery → *Gallery* section → **Images**: add a photo, caption and credit. Choose *Masonry* or *Even grid*. |
| Add the full-day schedule graphic or PDF | **Pages** → Schedule → *Schedule graphic* section. Upload a tall image and/or a PDF. Leave both empty and the section disappears. |
| Turn a whole page off | **Pages** → the page → untick **Show this page**. It drops off the site and out of the menu. Tick it again to bring it back. |
| Change a page's header | **Pages** → the page → its first section, **Hero banner** (small line, title, paragraph). About uses the *Statement* size. |
| Change the contact email or socials | **Pages** → Contact → *Contact details* section. |
| Hide the sponsor row at the bottom of pages | **Site settings** → untick *Show sponsor logos at the bottom of every page* (or tick *Hide the sponsor strip* on one page). |
| Change the menu, footer, or day colors | **Site settings**. |
| Re-theme the whole site | **Site settings → Theme color**: paste a hex code (like `#D7263D`). Every accent, button and the red offsets follow it. If the new color is light, set *Text color on top of the theme color* to `#000000`. |
| Change the paper color | **Site settings → Page background (paper) color**. `#FFFFFF` gives plain white; the grain stays. |
| Change the scrolling tape on the home banner, or the red menu button | **Site settings → Scrolling tape** / **Menu button**. |
| Change the info bar under the home banner | **Pages → Home → Hero banner → Info bar**. |
| Upload photos | Use the image field's picker, or the **Graphics / Headshots / Uploads** media folders. |

One event entry feeds its card, the schedule, the poster carousels and (for workshops/panels) their pages, so you only enter it once.

Anything marked **(sample)** or using a "SAMPLE" picture is placeholder content: edit or delete it.

## Change the layout of a page
Open **Pages** → pick a page → **Sections**. Each section is a block:

- **Hero banner** – *Big* (home: the logo poster, scrolling tape and info bar), *Short banner* (inner pages) or *Statement* (tall and dark, used on About).
- **Featured carousel** – everything marked Featured.
- **Passes / tickets** – plus optional links underneath (e.g. View all shows).
- **Event cards** – choose which types (Show, Workshop, Panel).
- **Poster carousel** – posters with title and time; choose which types.
- **Workshops / Panels** – photo, title, description, bio, price and buy link for each workshop or panel.
- **Schedule** – all events grouped by day, sorted by time.
- **Schedule graphic** – a tall schedule image and/or PDF to open or download.
- **People** – choose a category and Photo cards or Names list.
- **Feature** – an image beside a title, description and links (used on About).
- **Gallery** – photos that open full size.
- **Sponsor logos** – logos with company names.
- **Call to action button** – a heading, a line of text and one big button (e.g. GoFundMe). Hidden until the link is filled in.
- **Contact details** – email plus any other links (Instagram, etc.).
- **Press and news list** – newest first; set *How many to show* for a short list.
- **Text** – free text with links and formatting.

Drag sections to reorder, use **+** to add one, the trash icon to remove one, or tick **Hide this section** to switch it off for now.
*Link name* lets the menu jump to a section: a section with link name `shows` is reached by `/#shows`.

## Add a new page
**Pages** → Add. Give it a title and a web address ending in `.html` (e.g. `/faq.html`), add sections, save. Then add it to the menu in **Site settings → Menu links**.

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
