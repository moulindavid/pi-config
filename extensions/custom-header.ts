/**
 * Custom Header Extension
 *
 * Replaces the built-in startup header with an identical copy you can customize.
 * Edit the `buildHeader()` function below to change what's shown at startup.
 *
 * Usage: Just edit this file and run /reload in pi.
 * To restore the built-in header: rename/delete this file and /reload.
 */

import type { ExtensionAPI, Theme } from "@earendil-works/pi-coding-agent";
import { VERSION } from "@earendil-works/pi-coding-agent";

/**
 * Build the header text. This is what you customize.
 *
 * Currently replicates the built-in header exactly:
 *   - App name + version
 *   - Keybinding hints
 *
 * To customize, just edit the `logo` or `hints` array below.
 */
function buildHeader(theme: Theme): string {
	// ── Logo ──────────────────────────────────────────────
	// Change this to whatever you want as the title line.

	const mark = [
		"   ███████████████████████████╗      ",
		"   ╚══██████╔════════██████╔══╝      ",
		"      ██████║        ██████║       _,-._",
		"      ██████║        ██████║      / \\_/ \\",
		"      ██████║        ██████║      >-(_)-<    ",
		"      ██████║        ██████║      \\_/ \\_/",
		"      ██████║        ██████║        `-'",
		"      ██████║        ██████║          ",
		"   ████████████╗  ████████████╗      ",
		"   ╚═══════════╝  ╚═══════════╝      ",
	].map((line) => theme.bold(theme.fg("accent", line))).join("\n");

	return [
		"",
		mark,
		theme.fg("dim", `pi v${VERSION}`),
	].join("\n");
}



export default function (pi: ExtensionAPI) {
	pi.on("session_start", async (_event, ctx) => {
		if (!ctx.hasUI) return;

		ctx.ui.setHeader((_tui, theme) => ({
			render(_width: number): string[] {
				return buildHeader(theme).split("\n");
			},
			invalidate() {},
		}));
	});

	// Command to restore the built-in header
	pi.registerCommand("builtin-header", {
		description: "Restore the built-in startup header",
		handler: async (_args, ctx) => {
			ctx.ui.setHeader(undefined);
			ctx.ui.notify("Built-in header restored", "info");
		},
	});
}
