import React from "react";
import {
	View,
	Text,
	StyleSheet,
	Image,
	useWindowDimensions,
	use,
	SafeAreaView,
} from "react-native";
import { SvgUri } from "react-native-svg";
import { COLORS, SIZES } from "../../constants";
export default OnboardingItem = ({ item }) => {
	//   const { width } = useWindowDimensions();
	//   console.log(item);
	return (
		<SafeAreaView>
			<View style={styles.container}>
				<Image source={item.image} style={styles.image} resizeMode="contain" />
				{/* <SvgUri width="100%" height="100%" uri={item.image} /> */}
				{/* <Text>Screen</Text> */}

				<View style={{ flex: 0.3 }}>
					<Text style={styles.title}>{item.title}</Text>
					<Text style={styles.description}>{item.description}</Text>
				</View>
			</View>
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		width: SIZES.mobileWidth - 10,
	},
	image: {
		flex: 0.7,
		justifyContent: "center",
		width: "80%",
	},
	title: {
		fontWeight: "800",
		fontSize: 28,
		marginBottom: 10,
		color: COLORS.primary,
		textAlign: "center",
	},
	description: {
		fontWeight: "300",
		color: "#62656b",
		textAlign: "center",
		paddingHorizontal: 64,
	},
});
