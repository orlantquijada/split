import {
	blueP3,
	goldP3,
	grassP3,
	limeP3,
	orangeP3,
	pinkP3,
	redP3,
	skyP3,
	violetP3,
} from "@radix-ui/colors";

export const userColorsMap = {
	blue: {
		background: blueP3.blue3,
		selectedBackground: blueP3.blue8,
		border: blueP3.blue6,
		text: blueP3.blue11,
		selectedText: blueP3.blue2,
	},
	gold: {
		background: goldP3.gold3,
		selectedBackground: goldP3.gold8,
		border: goldP3.gold6,
		text: goldP3.gold11,
		selectedText: goldP3.gold2,
	},
	grass: {
		background: grassP3.grass3,
		selectedBackground: grassP3.grass8,
		border: grassP3.grass6,
		text: grassP3.grass11,
		selectedText: grassP3.grass2,
	},
	pink: {
		background: pinkP3.pink3,
		selectedBackground: pinkP3.pink8,
		border: pinkP3.pink6,
		text: pinkP3.pink11,
		selectedText: pinkP3.pink2,
	},
	red: {
		background: redP3.red3,
		selectedBackground: redP3.red8,
		border: redP3.red6,
		text: redP3.red11,
		selectedText: redP3.red2,
	},
	sky: {
		background: skyP3.sky3,
		selectedBackground: skyP3.sky8,
		border: skyP3.sky6,
		text: skyP3.sky11,
		selectedText: skyP3.sky2,
	},
	violet: {
		background: violetP3.violet3,
		selectedBackground: violetP3.violet8,
		border: violetP3.violet6,
		text: violetP3.violet11,
		selectedText: violetP3.violet2,
	},
	lime: {
		background: limeP3.lime3,
		selectedBackground: limeP3.lime8,
		border: limeP3.lime6,
		text: limeP3.lime11,
		selectedText: limeP3.lime2,
	},
	orange: {
		background: orangeP3.orange3,
		selectedBackground: orangeP3.orange8,
		border: orangeP3.orange6,
		text: orangeP3.orange11,
		selectedText: orangeP3.orange2,
	},
};

export const userColors = Object.entries(userColorsMap).map(
	([key, value]) =>
		({
			name: key,
			...value,
		}) as {
			name: string;
			background: string;
			border: string;
			text: string;
		},
);

export type UserColor = keyof typeof userColorsMap;
