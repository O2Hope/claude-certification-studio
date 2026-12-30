import { domains, weights, lessons, bank, allocation } from "./content.js";
import { modules, goals } from "./roadmap.js";
import { labs, hints } from "./labs.js";
export default {
  id: "developer-foundations",
  title: "Developer Foundations",
  available: true,
  course:
    "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations",
  domains,
  weights,
  lessons,
  bank,
  modules,
  goals,
  labs,
  hints,
  exam: { minutes: 120, allocation },
  examDay: 27,
  reviewAfter: 21,
};
