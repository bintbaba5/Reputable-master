import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { COLORS, icons, SIZES } from "../constants";
import { TouchableOpacity } from "react-native";
import { Image } from "react-native";

const Navbar = ({ navigation, name = "" }) => {
	return (
		<View
			style={{
				flexDirection: "row",
				justifyContent: "space-between",
				alignItems: "flex-end",
				paddingHorizontal: SIZES.padding,
				paddingTop: 30,
				// backgroundColor: "#77eed8",
			}}
		>
			<TouchableOpacity
				style={{ justifyContent: "center", width: 50 }}
				onPress={() => navigation.goBack()}
			>
				<Image
					source={icons.back_arrow}
					style={{
						width: 30,
						height: 30,
						tintColor: COLORS.white,
					}}
				/>
			</TouchableOpacity>
			<View
				style={{
					justifyContent: "center",
					alignItems: "center",
				}}
			>
				<Text
					style={{
						color: COLORS.white,
						textAlign: "center",
						fontSize: 18,
						paddingBottom: 10,
					}}
				>
					{name}
				</Text>
			</View>
			<TouchableOpacity
				style={{
					justifyContent: "center",
					alignItems: "flex-end",
					width: 50,
				}}
				onPress={() => navigation.navigate("Home")}
			>
				<Image
					source={icons.home}
					style={{
						width: 30,
						height: 30,
						tintColor: COLORS.white,
					}}
				/>
			</TouchableOpacity>
		</View>
	);
};

export default Navbar;

const styles = StyleSheet.create({});
