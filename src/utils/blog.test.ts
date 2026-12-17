import { describe, expect, test } from "vitest";
import { calculateReadTime, getLocalizedLang, slugify } from "./blog";

describe("getLocalizedLang", () => {
	test("normalizes locale variants", () => {
		expect(getLocalizedLang("en")).toBe("en");
		expect(getLocalizedLang("en-US")).toBe("en");
		expect(getLocalizedLang("EN-GB")).toBe("en");
		expect(getLocalizedLang("fr")).toBe("fr");
		expect(getLocalizedLang("fr-CH")).toBe("fr");
		expect(getLocalizedLang(undefined)).toBe("fr");
	});
});

describe("slugify", () => {
	test("strips accents, punctuation, and trailing hyphens", () => {
		expect(slugify("Du neuf pour Livres en classe ! ")).toBe(
			"du-neuf-pour-livres-en-classe",
		);
		expect(slugify("  Mon TPI : Contrôle de lumière KNX  ")).toBe(
			"mon-tpi-controle-de-lumiere-knx",
		);
		expect(slugify("Slope — ESP32-C3 + IMU 416 Hz")).toBe(
			"slope-esp32-c3-imu-416-hz",
		);
	});
});

describe("calculateReadTime", () => {
	test("returns 1 min minimum and scales at 200 wpm", () => {
		expect(calculateReadTime("Short post")).toBe("1 min");
		const words400 = Array.from({ length: 400 }, () => "word").join(" ");
		expect(calculateReadTime(words400)).toBe("2 min");
		const words650 = Array.from({ length: 650 }, () => "word").join(" ");
		expect(calculateReadTime(words650)).toBe("4 min");
	});

	test("strips markdown URLs and code fence markers from word count", () => {
		const md =
			"![alt text](https://example.com/very/long/image/path.png) [link label](https://example.com/foo/bar)";
		expect(calculateReadTime(md)).toBe("1 min");
	});
});
