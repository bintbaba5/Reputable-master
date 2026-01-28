import {
	StyleSheet,
	Text,
	View,
	TouchableOpacity,
	FlatList,
} from "react-native";
import React from "react";
import { COLORS } from "../../constants";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const Options = ({
	question,
	currentQuestionIndex,
	currentOptionSelected,
	setCurrentOptionSelected,
	setScore,
	score,
	setShowNextButton,
	setShowPrevButton,
}) => {
	const validateAnswer = (selectedOption) => {
		setCurrentOptionSelected(selectedOption);
		if (selectedOption) {
			// Set Score
			setScore(score + 1);
		}
		// Show Next Button
		setShowNextButton(true);
		setShowPrevButton(true);
	};
	function optionItems(option) {
		let item = option.item;
		return (
			<TouchableOpacity
				onPress={() => validateAnswer(item)}
				// disabled={isOptionsDisabled}
				// key={option.id}
				style={{
					borderWidth: 3,
					borderColor:
						item == currentOptionSelected
							? COLORS.yellow
							: COLORS.secondary + "40",
					backgroundColor:
						item == currentOptionSelected
							? COLORS.yellow + "20"
							: COLORS.secondary + "20",
					height: 60,
					borderRadius: 20,
					flexDirection: "row",
					alignItems: "center",
					justifyContent: "space-between",
					paddingHorizontal: 20,
					marginVertical: 10,
				}}
			>
				<Text style={{ fontSize: 20, color: COLORS.white }}>{item.text}</Text>

				{/* Show Check Icon based on choice answer*/}
				{item == currentOptionSelected ? (
					<View
						style={{
							width: 30,
							height: 30,
							borderRadius: 30 / 2,
							backgroundColor: COLORS.yellow,
							justifyContent: "center",
							alignItems: "center",
						}}
					>
						<MaterialCommunityIcons
							name="check"
							style={{
								color: COLORS.white,
								fontSize: 20,
							}}
						/>
					</View>
				) : null}
			</TouchableOpacity>
		);
	}
	return (
		<View style={{ marginBottom: "30%" }}>
			<FlatList
				data={question[currentQuestionIndex]?.options}
				keyExtractor={({ id }, index) => id}
				showsVerticalScrollIndicator={false}
				renderItem={optionItems}
			/>
		</View>
	);
};

export default Options;

const styles = StyleSheet.create({});
