// DRAFT quiz copy — question 1 is from the wireframe, 2-4 are placeholders until the real copy is written.
// each answer points at a book title. whichever book gets picked the most is the result (see Quiz.jsx).
// keeping the questions in a data file means rewriting the copy never touches the component code.
export const QUIZ_QUESTIONS = [
	{
		question: "pick a breakup coping mechanism:",
		answers: [
			{ text: "cry in the bath to lana del rey", book: "Cleopatra and Frankenstein" },
			{ text: "text the group chat in ALL CAPS", book: "Everything I Know About Love" },
			{ text: "dye your hair at 2am", book: "Bunny" },
			{ text: "move back to your hometown and solve a cold case", book: "All the Missing Girls" },
			{ text: "paint the whole thing out until it's art", book: "Lola in the Mirror" },
		],
	},
	{
		question: "choose a beverage:",
		answers: [
			{ text: "flat champagne at 4am", book: "Cleopatra and Frankenstein" },
			{ text: "a bottle of red shared on the kitchen floor", book: "Everything I Know About Love" },
			{ text: "something pink in a teacup (don't ask what's in it)", book: "Bunny" },
			{ text: "gas station sweet tea, humid night", book: "All the Missing Girls" },
			{ text: "whatever's in the cooler at the junkyard", book: "Lola in the Mirror" },
		],
	},
	{
		question: "pick your villain-era outfit:",
		answers: [
			{ text: "his shirt, your heels, no plan", book: "Cleopatra and Frankenstein" },
			{ text: "sequins on a tuesday", book: "Everything I Know About Love" },
			{ text: "pastel babydoll dress with a little blood on the lace", book: "Bunny" },
			{ text: "an old varsity jacket that isn't yours", book: "All the Missing Girls" },
			{ text: "paint-splattered overalls", book: "Lola in the Mirror" },
		],
	},
	{
		question: "describe your ideal sunday:",
		answers: [
			{ text: "brunch that turns into a fight that turns into a gallery opening", book: "Cleopatra and Frankenstein" },
			{ text: "hungover, horizontal, surrounded by your favourite people", book: "Everything I Know About Love" },
			{ text: "a writing workshop that is definitely a cult", book: "Bunny" },
			{ text: "a long drive with the windows down and something to hide", book: "All the Missing Girls" },
			{ text: "making something beautiful out of something broken", book: "Lola in the Mirror" },
		],
	},
];

// the result blurb for each book, matched by title
export const QUIZ_RESULTS = {
	"Lola in the Mirror": "you see beauty where nobody else is looking. keep painting, even on the walls of a hearse.",
	"Everything I Know About Love": "your soulmate is in the group chat. go text them something unhinged.",
	"Bunny": "you crave belonging (and cupcakes). be careful who you let into the workshop.",
	"Cleopatra and Frankenstein": "you leap first and read the terms and conditions never. iconic. concerning.",
	"All the Missing Girls": "you know more than you're saying, and honestly, so does everyone in your hometown.",
};
