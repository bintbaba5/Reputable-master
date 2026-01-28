import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { COLORS } from "../../constants";

const Questions = ({ question, currentQuestionIndex }) => {
	return (
		<View
			style={{
				marginVertical: 20,
			}}
		>
			{/* Question Counter */}
			<View
				style={{
					flexDirection: "row",
					alignItems: "flex-end",
				}}
			>
				<Text
					style={{
						color: COLORS.white,
						fontSize: 20,
						opacity: 0.6,
						marginRight: 2,
					}}
				>
					{currentQuestionIndex + 1}
				</Text>
				<Text style={{ color: COLORS.white, fontSize: 18, opacity: 0.6 }}>
					/ {question.length}
				</Text>
			</View>

			{/* Question */}
			<Text
				style={{
					color: COLORS.white,
					fontSize: 30,
				}}
			>
				{question[currentQuestionIndex]?.prompt}
			</Text>
		</View>
	);
};

export default Questions;

const styles = StyleSheet.create({});
