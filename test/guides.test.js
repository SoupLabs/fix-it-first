import assert from "node:assert/strict";
import { test } from "node:test";
import { GUIDES } from "../guides.js";
import { Session } from "../session.js";

/** Every possible route through a guide. Fails if a route loops. */
function routes(guide, id = guide.first, path = []) {
  assert.ok(Object.hasOwn(guide.steps, id), `${guide.id}: "${id}" does not exist`);
  assert.ok(!path.includes(id), `${guide.id}: loops back to "${id}"`);
  const step = guide.steps[id];
  const here = [...path, id];
  return step.ask ? [...routes(guide, step.yes, here), ...routes(guide, step.no, here)] : [here];
}

test("guide names are unique", () => {
  assert.equal(new Set(GUIDES.map((g) => g.id)).size, GUIDES.length);
});

for (const guide of GUIDES) {
  test(`${guide.id}: every route ends, and every step can be reached`, () => {
    const reached = new Set(routes(guide).flat());
    assert.deepEqual(Object.keys(guide.steps).filter((id) => !reached.has(id)), []);
  });

  test(`${guide.id}: no route takes more than 8 questions`, () => {
    for (const route of routes(guide)) assert.ok(route.length - 1 <= 8, route.join(" > "));
  });

  test(`${guide.id}: each step is one complete question or ending`, () => {
    for (const [id, step] of Object.entries(guide.steps)) {
      assert.equal([step.ask, step.fixed, step.handOff].filter(Boolean).length, 1, id);
      if (step.ask) assert.match(step.ask, /\?$/, `${id} should end by asking something`);
    }
  });
}

test("a session follows answers, goes back, and writes notes", () => {
  const session = new Session(GUIDES.find((g) => g.id === "printer"));
  session.answer(true);
  assert.equal(session.stepId, "chosen");
  session.back();
  assert.equal(session.stepId, "power");
  session.answer(false);
  session.answer(true);
  assert.ok(session.finished);
  assert.throws(() => session.answer(true), /already finished/);
  assert.match(session.notes(), /1\. Is the printer on.*No\.\n2\. Turn it on.*Yes\.\n\nResult: /s);
});
