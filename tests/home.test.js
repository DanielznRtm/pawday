import { expect, inject, test } from "vitest";
import messages from "../messages/en.json";

test("GET / explains PawDay and says payments are simulated", async () => {
  const response = await fetch(inject("baseUrl"));
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toContain(messages.description);
  expect(html).toContain(messages.simulated);
});
