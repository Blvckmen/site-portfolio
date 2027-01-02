# Site: a portfolio for builders and trades

**[Try it live](https://blvckmen.github.io/site-portfolio/)**, on a phone or a computer.

A free website for people who build things. As visitors scroll, a house goes up in front of them: string lines, slab, brick by brick, roof timbers, slates, glass, garden, and finally the lights coming on at dusk. Huge words stand behind the building, with the roof passing in front of them.

![A brick and larch house at dusk with the word Home standing behind the roof](images/preview.jpg)

![A half-built house with scaffolding and the word Timber behind the rafters](images/preview-frame.jpg)

![A before and after picture of a living room with a wall of glass](images/preview-jobs.jpg)

- **A film you scroll.** 90 pictures of one house being built, made in 3D with realistic light and materials. The sky is see-through, so your words can sit behind the roof.
- **Runs smoothly on ordinary phones.** The 3D work is already done, so phones only have to show pictures.
- **Before and after.** Every job can have a slider to drag between the two.
- **Made to get calls.** The phone number stays at the top of the page and is impossible to miss at the bottom. One tap rings you.
- **Your own time-lapse.** Swap the film for one of your real jobs.
- **One file to edit.** Your words, steps, jobs and questions are all in `content.js`.
- **Everyone can use it.** It works with a keyboard, and respects reduced motion by showing one picture for each step.
- **No build step, no tracking**, and nothing loaded from other sites.

Hobday & Daughter are made up, and so are their jobs. Every picture is computer-made for this template, so there is nobody to credit.

## Make it yours

1. Click **Use this template** on GitHub, or download the ZIP.
2. Open `content.js` in any text editor and change the words. It has notes beside each part.
3. Put photos of your work in the `jobs` folder and list them in `content.js`.
4. Change the marked lines at the top of `index.html`. Search engines and shared links read those. One of them is the picture people see when your link is shared: put your own address there, and your own picture in `images/preview.jpg`.

**Please replace the example jobs with your own before you put it online.** People will take those pictures as proof of your work.

**If something's wrong,** a yellow box tells you what: a picture that can't be found, a misspelt word, or a name left over from the example. Only you see it, on your own computer. With Node installed, `node check.js` gives the same list.

### Or let an AI assistant do it

Open the project in any AI assistant that can edit files, and paste this. It has its own guide in `AGENTS.md`.

```
Read AGENTS.md in this project, then help me make this portfolio mine.
Ask me for what you need, a few questions at a time. Use only what I tell you: don't invent clients, numbers, quotes or awards.
When you've finished, run the checker and tell me what's still sample text.
```

## Add a job

```js
{ title: 'Loft in Mill Lane', place: 'Threlby', year: '2026', text: 'A sentence or two.',
  before: 'jobs/loft-before.jpg', after: 'jobs/loft-after.jpg', alt: 'A loft bedroom with two roof windows' },
```

`before` is optional. The slider works best when both photos are taken from the same spot. Wide photos, about 1,500 by 1,000 pixels, are plenty.

## Use your own time-lapse

You need a video from a camera that stayed in one place, and [ffmpeg](https://ffmpeg.org), which is free. Empty the `film` folder, then run this from the template's folder. Change `30` to the length of your video in seconds:

```
ffmpeg -i my-build.mp4 -vf "fps=90/30,scale=1280:-2" -frames:v 90 -start_number 0 film/%02d.webp
```

Then change the `film` line in `content.js`:

```js
film: { folder: 'film', frames: 90, sky: false, focus: 50 },
```

`sky: false` puts the words in front, because an ordinary video doesn't have a see-through sky. `focus` is how far across the picture the building is, out of 100. Phones crop to that part. Match `from` and `to` in each step to your own film.

No time-lapse? Set `frames: 0` and the steps become a simple list.

## See it on your computer

Open `index.html` in your browser.

## Put it online for free

On GitHub, open **Settings**, then **Pages**, choose the `main` branch and save. Your site appears at `https://your-name.github.io/site-portfolio` after a minute or two. Netlify, Vercel and Cloudflare Pages work too: there is nothing to build.

## The files

| File | What it does |
| --- | --- |
| `content.js` | Your words, steps, jobs and questions |
| `check.js` | Finds mistakes in `content.js` while you're editing |
| `AGENTS.md` | A guide for AI assistants |
| `jobs/` | Photos of finished work |
| `film/` | The 90 pictures, and a small sky for each |
| `site.js` | Scrolling, sliders and links |
| `style.css` | Type, colours and layout |
| `fonts/` | The typeface and its licence |

## Licence

[MIT](LICENSE), including the film and the example pictures. Use it for yourself or for clients, and change anything. The small "Design by Daniel Obeng" link at the bottom is optional: set `credit: false` in `content.js` to remove it. Bricolage Grotesque uses the SIL Open Font License.

Designed and made by [Daniel Obeng](https://danielobeng.dev).
