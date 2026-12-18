import { afterEach, describe, expect, it, vi } from "vitest";

const ENV_KEYS = [
  "NEXT_PUBLIC_HALL_NUMBER",
  "NEXT_PUBLIC_HALL_NAME",
  "NEXT_PUBLIC_HALL_EMAIL",
] as const;

const savedEnv: Partial<Record<(typeof ENV_KEYS)[number], string | undefined>> = {};
for (const key of ENV_KEYS) {
  savedEnv[key] = process.env[key];
}

async function loadHall() {
  vi.resetModules();
  return import("../../hall");
}

afterEach(() => {
  for (const key of ENV_KEYS) {
    if (savedEnv[key] === undefined) delete process.env[key];
    else process.env[key] = savedEnv[key];
  }
});

describe("hall config", () => {
  it("defaults to Hall 12 - Marathas when env vars are unset", async () => {
    delete process.env.NEXT_PUBLIC_HALL_NUMBER;
    delete process.env.NEXT_PUBLIC_HALL_NAME;
    delete process.env.NEXT_PUBLIC_HALL_EMAIL;

    const hall = await loadHall();
    expect(hall.HALL_NUMBER).toBe("12");
    expect(hall.HALL_ROMAN).toBe("XII");
    expect(hall.HALL_NAME).toBe("Marathas");
    expect(hall.HALL_TITLE).toBe("Hall 12 - Marathas");
    expect(hall.HALL_ALT).toBe("Hall 12 Marathas");
    expect(hall.HALL_PORTAL_TITLE).toBe("Hall 12 - Marathas Portal");
    expect(hall.HALL_EMAIL).toBe("hall12@iitk.ac.in");
    expect(hall.HALL_ADMIN_IDENTIFIER).toBe("admin@hall12");
  });

  it("supports another hall number with an optional empty hall name", async () => {
    process.env.NEXT_PUBLIC_HALL_NUMBER = "13";
    process.env.NEXT_PUBLIC_HALL_NAME = "";
    delete process.env.NEXT_PUBLIC_HALL_EMAIL;

    const hall = await loadHall();
    expect(hall.HALL_NUMBER).toBe("13");
    expect(hall.HALL_ROMAN).toBe("XIII");
    expect(hall.HALL_NAME).toBe("");
    expect(hall.HALL_TITLE).toBe("Hall 13");
    expect(hall.HALL_ALT).toBe("Hall 13");
    expect(hall.HALL_PORTAL_TITLE).toBe("Hall 13 Portal");
    expect(hall.HALL_EMAIL).toBe("hall13@iitk.ac.in");
    expect(hall.HALL_ADMIN_IDENTIFIER).toBe("admin@hall13");
  });

  it("uses custom NEXT_PUBLIC_HALL_EMAIL when provided", async () => {
    process.env.NEXT_PUBLIC_HALL_NUMBER = "5";
    process.env.NEXT_PUBLIC_HALL_NAME = "Shivaji";
    process.env.NEXT_PUBLIC_HALL_EMAIL = "mess-hall5@iitk.ac.in";

    const hall = await loadHall();
    expect(hall.HALL_ROMAN).toBe("V");
    expect(hall.HALL_TITLE).toBe("Hall 5 - Shivaji");
    expect(hall.HALL_EMAIL).toBe("mess-hall5@iitk.ac.in");
  });
});
