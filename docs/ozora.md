# OZORA

OZORA is a small, fake operating system. It runs on the screen of the 3D monitor at `/monitor`. This page explains how it is built, for someone who is learning React.

- `/monitor` shows the monitor with a sharp, flat desktop on top of it.
- `/monitor?debug=true` draws the desktop inside the 3D scene and adds a debug panel, so you can orbit around the monitor.

## 1. Folder structure

```
app/
  globals.css               The theme: every colour, size, shadow and animation
  layout.tsx                Loads the three fonts
  monitor/page.tsx          The /monitor route. Reads the posts and shows the scene
  _lib/                     Server code: reads the posts, checks websites
  api/embeddable/route.ts   Tells Cirrus if a website can be shown inside it
  _components/
    three/                  The 3D scene: monitor model, camera, debug panel
    desktop/
      Desktop.tsx           Puts all the parts below together
      BootScreen.tsx        The start-up screen
      Clock.tsx             The big clock and the taskbar clock
      DesktopIcon.tsx       One icon on the desktop
      profile.ts            Your name, job, bio and links
      os/                   State and logic: apps, windows, weather, time
      window/               The window frame, title bar and dragging
      focus/                Focus mode: one app fills the browser
      taskbar/              The three pills at the bottom
      start/                The Start menu and its search
      weather/              The weather flyout
      ui/                   Small shared parts: icons, popover
      apps/                 One folder per app: cirrus/ and oread/
content/oread/              The posts, as Markdown files
design/                     The approved design
```

Two rules keep the code tidy:

- **Colours and sizes come from the theme.** Tailwind's own colours, text sizes, corners and shadows are switched off in `globals.css`. If you need a new value, add a token there and use its name.
- **Logic goes in `os/`, and drawing goes in the other folders.**

## 2. How the window manager works

All windows are described by one object, `OsState`, in `os/types.ts`:

```ts
{
  windows: {
    oread:  { open, closing, minimised, maximised, position, route },
    cirrus: { open, closing, minimised, maximised, position, route },
  },
  order: ["cirrus", "oread"], // back to front, so Oread is on top
  popover: null,              // or "start" or "weather"
  focusedFullscreen: null,    // the app in focus mode, such as "oread"
  query: "",                  // the text in the search box
}
```

The state changes in only one place, the **reducer** in `os/osReducer.ts`. A reducer is a function that takes the old state and an action, and returns the new state:

```
click → action { type: "minimise", id: "oread" } → osReducer → new state → React draws it
```

`os/OsProvider.tsx` holds the state with `useReducer` and shares it through **context**, so any component can use it without passing props down. There are two hooks:

- `useOsState()` gives you the state. The component draws again when the state changes.
- `useOsActions()` gives you functions such as `openApp("oread")` and `closeApp("cirrus")`. These functions never change, so a component that only uses actions does not draw again for nothing.

Some details that are good to know:

- **Which window is in front?** The last visible one in `order`. Bringing a window forward moves its id to the end of the list.
- **Closing has two steps.** `startClosing` plays the fade-out. After 160ms, `finishClosing` removes the window.
- **`position` starts as `null`.** This means "nobody has moved the window yet", so it opens at the place set in `os/apps.ts`.
- **`route` says what an app is showing.** Oread uses it for the open post. `openApp("oread", "designing-ozora")` opens that post, and `openApp("oread")` opens the feed.
- **Minimised windows are hidden, not removed.** This is why they remember what you were doing. The window shrinks into its taskbar button with a CSS transition (`window-minimised` in `globals.css`), and `os/dockPosition.ts` finds where the button is.

## 3. How the screen stays sharp and easy to read

The desktop is a page that must fit inside the monitor's screen. `three/monitor/FlatScreen.tsx` does this in two steps. It chooses a desktop size, and then it scales that desktop with the CSS `zoom` property.

### Step 1: choose the desktop size (auto UI scale)

A real computer uses a lower resolution on a small screen, so the text does not become tiny. OZORA does the same:

```
screenPx = width of the monitor's screen on the page

W    = screenPx / 0.9, but never less than 1280 or more than 1920
H    = W × 9 / 16
zoom = screenPx / W
```

For example:

| Browser window | Desktop size (W × H) | Zoom  |
| -------------- | -------------------- | ----- |
| 1920 × 1080    | 1920 × 1080          | 0.943 |
| 1440 × 900     | 1509 × 849           | 0.9   |
| 1366 × 768     | 1431 × 805           | 0.9   |
| 1024 × 768     | 1280 × 720           | 0.755 |

So the zoom stays close to `0.9`, and a smaller browser window gets a smaller desktop instead of smaller text. The three numbers (`0.9`, `1280` and `1920`) are in `three/constants.ts`.

The rest of the desktop has to work at any size:

- `useDeskSize()` from `os/deskSize.ts` gives a component the current `width` and `height`.
- Windows use a **share** of the desktop, such as `width: 0.7` for 70%. `os/windowFrame.ts` turns the shares into pixels, and keeps every window on the desktop when the size changes.
- On very small screens the zoom goes below `0.9`. The text sizes in `globals.css` then grow a little, so the text in windows is never smaller than about 13px on your screen.

The debug view always uses 1920 × 1080, because there the desktop is part of the 3D scene.

### Step 2: scale it with `zoom`

A 3D transform can draw the page as a picture first and then resize the picture, which makes text blurry. `zoom` is different: the browser lays out the page again and draws the letters at their final size, so they stay sharp. The debug view does use a 3D transform, because there the desktop has to turn with the monitor.

### Why dragging divides by the scale

Scaling causes one problem. The mouse moves in **screen pixels**, but a window's position is in **desktop pixels**. If the zoom is `0.5`, moving the mouse 100 screen pixels should move the window 200 desktop pixels. So the movement is divided by the scale:

```ts
scale = desktopRoot.getBoundingClientRect().width / W;
x = startX + (mouseX - mouseStartX) / scale;
```

`getBoundingClientRect()` gives the size _after_ zoom or a 3D transform, so the same line works in both views. Without the division, the window would fall behind the mouse.

The code is in `os/desktopScale.ts` and `window/useWindowDrag.ts`. The drag uses **pointer capture**, which means the title bar keeps getting mouse events even when the mouse moves off it.

## 4. How focus mode works

Focus mode shows one app over the whole browser window at zoom 1, so it is comfortable to read. To start it, use the button with two arrows in the title bar, "Read in focus" in an Oread post, or the `F` key. To leave, use "Exit focus", `Esc` or `F`.

The state is one value, `focusedFullscreen`. It holds the id of the app, or `null`.

The hard part is that the app must not lose anything: the open post, the scroll position, the Cirrus tabs. If React removed the app from the window and built it again somewhere else, all of that would start from zero. So the app is **moved**, not built again:

1. When a window opens, `window/Window.tsx` makes one empty `<div>`. It draws the app into this `<div>` with a **portal**. A portal lets React draw into an element in another part of the page.
2. In focus mode, `focus/FocusLayer.tsx` covers the browser and moves the `<div>` into itself. React still sees the same app in the same `<div>`, so its state stays.
3. On exit, the layer fades out and the `<div>` goes back to the window.

`focus/moveKeepingState.ts` does the moving. It uses `moveBefore()`, a new browser function that keeps web pages in Cirrus loaded. Browsers that do not have it still work, but the page in Cirrus loads again.

An app can check `inFocusMode` from `useWindow()` to look different in focus mode. Add `{...FOCUS_TARGET}` to the part that should scroll with the arrow keys, as `Article.tsx` does.

One limit: when you click inside a website in Cirrus, that website gets the keys. `F` and `Esc` do not reach OZORA then, so use the "Exit focus" button.

## 5. Add a new app in 3 steps

As an example, here is a Notes app.

**Step 1.** Save a 512px PNG icon as `public/desktop/icons/notes.png`, and add the app to `APPS` in `os/apps.ts`:

```ts
{
  id: "notes",
  label: "Notes",
  icon: "/desktop/icons/notes.png",
  window: {
    startMaximised: false,
    x: 0.2,
    y: 0.1,
    width: 0.5,
    height: 0.6,
    maxWidth: 900,
    maxHeight: 640,
  },
},
```

`startMaximised: true` makes the app open filling the whole desktop, as Oread does. The other values are then its size after you click Restore.

The first four numbers are shares of the desktop, so `0.5` is half of it. The last two are limits in pixels.

**Step 2.** Create the app in `apps/notes/Notes.tsx`. Start with a `TitleBar`. It adds dragging, the window buttons and focus mode for you:

```tsx
"use client";

import { TitleBar } from "../../window/TitleBar";

export function Notes() {
  return (
    <>
      <TitleBar className="h-11.5 items-center bg-ink-200 pl-4">
        <span className="flex-1 text-label font-medium">Notes</span>
      </TitleBar>
      <div className="flex-1 overflow-auto p-6">Hello!</div>
    </>
  );
}
```

**Step 3.** Connect the two in `apps/index.ts`:

```ts
export const APP_COMPONENTS: Record<AppId, ComponentType<AppProps>> = {
  oread: memo(Oread),
  cirrus: memo(Cirrus),
  notes: memo(Notes),
};
```

The desktop icon, the taskbar button, the Start menu and search now include the new app. If you forget step 3, TypeScript shows an error.

## 6. Add a new Oread post

Create a file in `content/oread/`, for example `my-new-post.md`:

```md
---
title: My new post
subtitle: One sentence about it.
tag: Design
date: 2027-01-15
draft: true
---

Write your post here, in Markdown.
```

- The part between the `---` lines is called **frontmatter**. `title`, `subtitle`, `tag` and `date` are required. The build stops with a clear message if one is missing.
- `draft: true` shows a "Draft" badge. The post is **still public**, so do not put secrets in it. Remove the line when the post is finished.
- `tag` decides which topic shows the post. The topics are in `apps/oread/topics.ts`.
- The read time is worked out from the number of words, and the newest post is shown first.

Posts are read when the site is built, and then cached. This has two effects:

- With `npm run dev`, do a **hard refresh** (Ctrl + Shift + R) to see your changes. A normal refresh can show the old text.
- On the live site, build and deploy again to publish a post.

## 7. How Cirrus shows real websites

Cirrus shows a website in an `<iframe>`, which is a page inside a page. Each website decides if it allows this, with a header called `X-Frame-Options` or `frame-ancestors`. Browsers always obey it.

JavaScript on a page cannot read the headers of another website, so Cirrus asks our own server first:

```
type an address → /api/embeddable?url=… → yes: show the iframe
                                        → no:  show the "Open in a new tab" card
```

- Wikipedia, react.dev and threejs.org allow it. GitHub and LinkedIn do not, so they show the card.
- Google blocks its normal address, but allows a special one with `igu=1`. YouTube has one for videos. `apps/cirrus/embedUrl.ts` changes the address for you. Google does not document `igu=1`, so it could stop working one day. Cirrus would then show the card.
- If you click a link **inside** a website and the next site blocks frames, the browser shows its own error there. Cirrus cannot see this. Use the button at the end of the address bar to open the tab's address in a real browser tab.
- The server visits addresses that strangers type, so `_lib/publicLookup.ts` refuses private ones such as `localhost` or `192.168.0.1`. Keep that check if you change this code.
