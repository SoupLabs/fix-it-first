import { GUIDES } from "./guides.js";
import { Session } from "./session.js";

const app = document.getElementById("app");
let session = null;

function element(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

const button = (textContent, onclick) => element("button", { textContent, onclick });

function show(heading, ...content) {
  const title = element("h1", { textContent: heading, tabIndex: -1 });
  const problem = session ? [element("p", { className: "problem", textContent: session.guide.title })] : [];
  app.replaceChildren(...problem, title, ...content);
  title.focus({ preventScroll: true }); // so screen readers hear each new question
  scrollTo(0, 0);
}

function home() {
  session = null;
  history.replaceState(null, "", location.pathname);
  show(
    "What's going wrong?",
    element("p", { textContent: "Answer one question at a time. If it can't be fixed here, you'll get notes to hand to whoever helps next." }),
    element("div", { className: "problems" }, ...GUIDES.map((guide) => button(guide.title, () => start(guide)))),
  );
}

function start(guide) {
  session = new Session(guide);
  history.replaceState(null, "", `#${guide.id}`);
  render();
}

function move(action) {
  action();
  render();
}

function navigation() {
  const buttons = [button("Start over", home)];
  if (session.answers.length) buttons.unshift(button("Back", () => move(() => session.back())));
  return element("div", { className: "small" }, ...buttons);
}

function render() {
  const { ask, how, fixed, handOff } = session.step;
  if (ask) {
    show(
      ask,
      ...(how ? [element("p", { className: "how", textContent: how })] : []),
      element("div", { className: "answers" }, button("Yes", () => move(() => session.answer(true))), button("No", () => move(() => session.answer(false)))),
      navigation(),
    );
    return;
  }
  const notes = element("pre", { textContent: session.notes() });
  const copy = button("Copy notes", async () => {
    try {
      await navigator.clipboard.writeText(session.notes());
      copy.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(notes);
      copy.textContent = "Selected. Press Ctrl+C or Cmd+C";
    }
  });
  const nav = navigation();
  nav.prepend(copy);
  show(fixed ? "That should do it" : "Time to hand it over", element("p", { className: "ending", textContent: fixed ?? handOff }), notes, nav);
}

const linked = GUIDES.find((guide) => `#${guide.id}` === location.hash);
if (linked) start(linked);
else home();
