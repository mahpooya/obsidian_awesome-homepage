import { describe, expect, test, jest } from "@jest/globals";
import { TFile } from "obsidian";

/**
 * Unit tests for frontmatter-processes (0.3.1: timestamp preservation when changing state/priority).
 */

describe("processFrontMatterPreserveTimestamp", () => {
  test("restores mtime after processFrontMatter (0.3.1 regression)", async () => {
	  let processPromise: Promise<unknown> | undefined;

    jest.isolateModules(() => {
      const origMtime = 1000000;

	    const { TFile } = require("obsidian") as typeof import("obsidian");

	    const mockFile = Object.assign(
	        Object.create(TFile.prototype) as TFile,
	        {
	            path: "Project A/note-1.md",
	            stat: { mtime: origMtime },
	        },
	    );      // const mockFile = {
      //   path: "Project A/note-1.md",
      //   stat: { mtime: origMtime },
      // };

      const modifyCalls: Array<{ content: string; options?: { mtime: number } }> = [];
      // noinspection JSMismatchedCollectionQueryUpdate
	    const processFrontMatterCalls: Array<(processor: (fm: unknown) => void) => void> = [];

      const mockProcessFrontMatter = jest.fn().mockImplementation(async (file: unknown, processor: (fm: unknown) => void) => {
        processFrontMatterCalls.push(processor);
        processor({ state: "Idea" });
      });

      const mockVault = {
        getAbstractFileByPath: jest.fn().mockReturnValue(mockFile),
        read: jest.fn().mockResolvedValue("---\nstate: Idea\n---\n\nContent"),
        modify: jest.fn().mockImplementation((_file: unknown, content: string, options?: { mtime: number }) => {
          modifyCalls.push({ content, options });
        }),
      };

      jest.doMock("src/logic/stores", () => ({
        getGlobals: () => ({
          plugin: {
            app: {
              fileManager: {
                processFrontMatter: mockProcessFrontMatter,
              },
              vault: mockVault,
            },
            refreshFileDependants: jest.fn(),
          },
        }),
      }));

      const { processFrontMatterPreserveTimestamp } = require("./frontmatter-processes") as typeof import('./frontmatter-processes');

	    processPromise = processFrontMatterPreserveTimestamp(mockFile, (frontmatter: unknown) => {
		    // @ts-ignore
		    frontmatter.state = "Drafting";
	    }).then(() => {
		    expect(mockVault.modify).toHaveBeenCalled();
		    const modifyCall = modifyCalls[modifyCalls.length - 1];
		    expect(modifyCall?.options?.mtime).toBe(origMtime);
	    });


    });

	  if (!processPromise) {
      throw new Error("processFrontMatterPreserveTimestamp was not executed");
    }

    await processPromise;
  });
});
