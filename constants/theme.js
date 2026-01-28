import { Dimensions } from "react-native";

let { width, height } = Dimensions.get("window");
const mobileWidth = width;
// const mobileWidth = 420;
export const COLORS = {
	primary: "#197f7f",
	secondary: "#F1E1A6",
	accent: "#FFB72B",

	success: "#00C851",
	error: "#ff4444",

	black: "#171717",
	white: "#FFFFFF",
	background: "#cbf3f0",
	yellow: "#f29100",
	lightyellow: "#fbd72b",
	lightgreen: "#A1E3D8",
	verylightyellow: "#F6FFA4",

	// ###################New Colors ##########
	lightGray: "#F5F7F9",
	lightGray2: "#FAFBFD",
	gray: "#BEC1D2",
	blue: "#42B0FF",
	darkgray: "#898C95",
	yellow: "#FFD573",
	lightBlue: "#95A9B8",
	darkgreen: "#008159",
	peach: "#FF615F",
	purple: "#8e44ad",
	red: "#FF0000",
	cyan: "#00FFFF",
	navy: "#000080",
	brown: "brown",
};

export const SIZES = {
	// global sizes
	base: 8,
	font: 14,
	radius: 12,
	padding: 24,
	padding2: 36,

	// font sizes
	largeTitle: 50,
	h1: 30,
	h2: 22,
	h3: 16,
	h4: 14,
	body1: 30,
	body2: 20,
	body3: 16,
	body4: 14,

	// app dimensions
	width,
	height,
	mobileWidth,
};
export const FONTS = {
	largeTitle: {
		// fontFamily: "Roboto_400Regular",
		fontSize: SIZES.largeTitle,
		lineHeight: 55,
	},
	h1: { fontSize: SIZES.h1, lineHeight: 36 },
	h2: { fontSize: SIZES.h2, lineHeight: 30 },
	h3: { fontSize: SIZES.h3, lineHeight: 22 },
	h4: { fontSize: SIZES.h4, lineHeight: 22 },
	body1: {
		// fontFamily: "Roboto_400Regular",
		fontSize: SIZES.body1,
		lineHeight: 36,
	},
	body2: {
		// fontFamily: "Roboto_400Regular",
		fontSize: SIZES.body2,
		lineHeight: 30,
	},
	body3: {
		// fontFamily: "Roboto_400Regular",
		fontSize: SIZES.body3,
		lineHeight: 22,
	},
	body4: {
		// fontFamily: "Roboto_400Regular",
		fontSize: SIZES.body4,
		lineHeight: 22,
	},
};

const appTheme = { COLORS, SIZES, FONTS };
export default appTheme;
