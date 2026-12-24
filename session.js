/** Walks through one guide and remembers every answer. Knows nothing about the page. */
export class Session {
  constructor(guide) {
    this.guide = guide;
    this.answers = []; // { step, yes }
  }

  get stepId() {
    const last = this.answers.at(-1);
    return last ? this.guide.steps[last.step][last.yes ? "yes" : "no"] : this.guide.first;
  }

  get step() {
    return this.guide.steps[this.stepId];
  }

  get finished() {
    return !this.step.ask;
  }

  answer(yes) {
    if (this.finished) throw new Error("This guide is already finished");
    this.answers.push({ step: this.stepId, yes });
  }

  back() {
    this.answers.pop();
  }

  /** Notes for the next person, so nobody has to repeat a step. */
  notes() {
    const tried = this.answers.map(({ step, yes }, i) => `${i + 1}. ${this.guide.steps[step].ask} ${yes ? "Yes" : "No"}.`);
    const { fixed, handOff } = this.step;
    const ending = fixed ? `Result: ${fixed}` : handOff ? `Next: ${handOff}` : "Still working on it.";
    return [`Problem: ${this.guide.title}`, "", "What was checked:", ...tried, "", ending].join("\n");
  }
}
