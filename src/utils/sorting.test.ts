import { describe, expect, test, jest } from "@jest/globals";
import { TFile, TFolder } from "obsidian";
import {
  sortItemsByName,
  sortItemsByCreationDate,
  sortItemsByModifiedDate,
  sortItemsByPriority,
  sortItemsByPriorityThenName,
  sortItemsByPriorityThenCreationDate,
  sortItemsByPriorityThenModifiedDate,
} from "./sorting";
import { PrioritySettings } from "src/types/types-map";

jest.mock("src/logic/frontmatter-processes", () => ({
	getFilePrioritySettings: (file: TFile) =>
   (file as TFile & { __priority?: PrioritySettings }).__priority ?? null,
}));

function makeFile(name: string, ctime: number, mtime: number, priority?: "High" | "Low") {
  const f = new TFile() as unknown;
	f.name = name;
	f.stat = { ctime, mtime };
  f.__priority = priority ? { name: priority } : null;
  return f as TFile;
}

function makeFolder(name: string) {
  const folder = new TFolder() as TFolder & { name: string };
  folder.name = name;
  return folder;
}

describe("sorting utils", () => {
  const fA = makeFile("a.md", 1, 10, "High");
  const fB = makeFile("b.md", 3, 30, "Low");
  const fC = makeFile("c.md", 2, 20);
  const folder = makeFolder("folder");

  test("sortItemsByName ascending/descending", () => {
    const asc = sortItemsByName([fB, fC, fA], "ascending").map((i) => i.name);
    const desc = sortItemsByName([fB, fC, fA], "descending").map((i) => i.name);
    expect(asc).toEqual(["a.md", "b.md", "c.md"]);
    expect(desc).toEqual(["c.md", "b.md", "a.md"]);
  });

  test("sortItemsByCreationDate respects only files, leaves folders equal", () => {
    const out = sortItemsByCreationDate([folder, fB, fA], "ascending");
    expect(out[0]).toBe(folder);
  });

  test("sortItemsByModifiedDate ascending/descending", () => {
    const asc = sortItemsByModifiedDate([fB, fC, fA], "ascending").map((i) => (i as TFile).stat.mtime);
    const desc = sortItemsByModifiedDate([fB, fC, fA], "descending").map((i) => (i as TFile).stat.mtime);
    expect(asc).toEqual([10, 20, 30]);
    expect(desc).toEqual([30, 20, 10]);
  });

  test("sortItemsByPriority puts High before Low and leaves folders", () => {
    const out = sortItemsByPriority([folder, fB, fA, fC]).map((item) =>
      item instanceof TFolder ? "folder" : item.name
    );
    // High a.md should come before Low b.md; folder unchanged relative where equal-comparisons occur
    expect(out).toContain("a.md");
    expect(out.indexOf("a.md")).toBeLessThan(out.indexOf("b.md"));
  });

  test("sortItemsByPriorityThenName", () => {
    const out = sortItemsByPriorityThenName([fB, fA, fC], "ascending");
	  const names = out
	    .filter((item): item is TFile => item instanceof TFile)
	    .map((item) => item.name);
    // Within same priority, name ascending; High before Low; nulls after defined priorities
    expect(names.indexOf("a.md")).toBeLessThan(names.indexOf("b.md"));
  });

  test("sortItemsByPriorityThenCreationDate", () => {
    const out = sortItemsByPriorityThenCreationDate([fB, fA, fC], "ascending");
	  const names = out
	    .filter((item): item is TFile => item instanceof TFile)
	    .map((item) => item.name);
    expect(names.indexOf("a.md")).toBeLessThan(names.indexOf("b.md"));
  });

  test("sortItemsByPriorityThenModifiedDate", () => {
    const out = sortItemsByPriorityThenModifiedDate([fB, fA, fC], "descending");
	  const names = out
	    .filter((item): item is TFile => item instanceof TFile)
	    .map((item) => item.name);
    expect(names.indexOf("a.md")).toBeLessThan(names.indexOf("b.md"));
  });
});


