# Fix It First

Computer help, one question at a time. It covers six common problems: no internet, a slow computer, a stuck printer, trouble signing in, suspicious emails and missing sound.

**Try it:** https://souplabs.github.io/fix-it-first/

If the problem can't be fixed safely, it stops and writes notes for whoever helps next:

```
Problem: The printer won't print

What was checked:
1. Is the printer on, with paper loaded and no error on its screen? Yes.
2. Is the right printer picked in the print window? Yes.
3. Cancel everything waiting to print, then turn the printer off and on. Does one page print? No.
4. Can someone else print to it? No.

Next: Nobody can print, so the problem is the printer or its connection. Pass on its name, location and any error code.
```

## How the guides are written

- **Start with what's quick and safe.** Checking a cable comes before changing a setting.
- **Split the problem in half.** "Does it work on another device?" rules out more than any single fix.
- **Know when to stop.** Some problems belong to a technician, the security team or a bank. The guide says so and never suggests risky steps.
- **Don't make people repeat themselves.** The notes list everything already tried.
- **No blame.** Someone who clicked a bad link needs to feel safe saying so quickly.

## How it's built

All the advice is in [`guides.js`](guides.js), so it can be edited without touching the rest of the code. [`session.js`](session.js) follows the answers and writes the notes. [`app.js`](app.js) draws the page.

The tests walk every possible route through every guide. They fail if a route loops, leads nowhere, or takes more than eight questions, or if a step can never be reached.

## Run it yourself

You need Node 20 or newer. There is nothing to install.

```sh
npm test   # check every route
npm start  # open http://localhost:8000 (uses Python)
```

Built with help from an AI coding assistant (Claude). MIT licensed.
