// the tarot illustrations aren't finished yet, so every card points to null for now and shows the sparkle placeholder.
// when an SVG is ready: put it in src/assets/images/tarot/, import it at the top of this file, and swap the null for the import.
// e.g. import theMoon from "../assets/images/tarot/tarot-moon.svg";  then  "the moon": theMoon,
export const TAROT_ART = {
	"the lovers": null,
	"the moon": null,
	"the fool": null,
	"the star": null,
	"three of cups": null,
	"the devil": null,
	"the tower": null,
	"the hanged man": null,
	"the curator": null,
};

// roman numerals for the per-book cards (the mood cards get theirs from the database)
export const TAROT_NUMERALS = {
	"the lovers": "VI",
	"the moon": "XVIII",
	"the fool": "0",
	"the star": "XVII",
	"three of cups": "III",
	"the devil": "XV",
	"the tower": "XVI",
	"the hanged man": "XII",
	"the curator": "XXII",
};

// used for the dropdowns on the curator's desk so new books use the same spelling as the art map above
export const TAROT_CARDS = [
	"the lovers", "the moon", "the fool", "the star", "three of cups",
	"the devil", "the tower", "the hanged man",
];

export const ASTRO_SIGNS = [
	"aries", "taurus", "gemini", "cancer", "leo", "virgo",
	"libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
];
