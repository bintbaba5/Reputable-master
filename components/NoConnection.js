import { StatusBar } from "expo-status-bar";
import React from "react";
import { StyleSheet, Text, View, Button, Image } from "react-native";
import * as Updates from "expo-updates";
import { COLORS } from "../constants";

const NoConnectionScreen = (props) => {
	return (
		<View style={styles.container}>
			<Image
				source={require("../assets/icons/no_connections.png")}
				style={{ width: "30%", height: "30%", tintColor: COLORS.white }}
				resizeMode="contain"
			/>
			<Button
				title="Reload page"
				onPress={() => {
					Updates.reloadAsync();
					props.onCheck;
				}}
			/>
		</View>
	);
};
const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.primary,
		alignItems: "center",
		justifyContent: "center",
	},
});
export default NoConnectionScreen;
