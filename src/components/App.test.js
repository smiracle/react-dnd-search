import { render, screen } from "@testing-library/react";
import NpcCalculator from "./NpcGenerator/NpcCalculator";

describe("is working", () => {
  // render(<App />);
  // const linkElement = screen.getByText(/My App/i);
  // expect(linkElement).toBeInTheDocument();
  it("should work", () => {
    expect(true).toBeTruthy();
  });
});

describe("load all npc archetypes using calculator class", () => {
  it("should return a collection of npc definition objects", () => {
    let archetypes = new NpcCalculator().getAllArchetypes();
    expect(archetypes[0].name).toBe("Acolyte");
    expect(archetypes[0].ac).toBe(10);
    expect(archetypes[1].name).toBe("Cultist");
    expect(archetypes[1].ac).toBe(12);
  });
});
