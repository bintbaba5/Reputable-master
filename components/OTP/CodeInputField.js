import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { COLORS } from "../../constants";

const CodeInputField = ({ setPinReady, code, setCode, maxLength }) => {
	const codeDigitsArray = new Array(maxLength).fill(0);
	const textInputRef = useRef(null);
	const [inputContainerIsFocused, setInputContainerIsFocus] = useState(false);
	useEffect(() => {
		setPinReady(code.length === maxLength);
		return () => setPinReady(false);
	}, [code]);
	const handleOnBlur = () => {
		setInputContainerIsFocus(false);
	};
	const handleOnPress = () => {
		setInputContainerIsFocus(true);
		textInputRef?.current?.focus();
	};
	const toCodeDigitInput = (_value, index) => {
		const emptyInputChar = " ";
		const digit = code[index] || emptyInputChar;
		// formatting
		const isCurrentDigit = index === code.length;
		const isLastDigit = index === maxLength - 1;
		const isCodeFull = code.length === maxLength;
		const isDigitFocused = isCurrentDigit || (isLastDigit && isCodeFull);
		// const StyedCodeInput =
		// 	inputContainerIsFocused && isDigitFocused ? (
		// 		(style = { borderColor: COLORS.darkgreen })
		// 	) : (
		// 		<View
		// 			key={index}
		// 			style={{
		// 				borderColor: COLORS.white,
		// 				minWidth: "15%",
		// 				borderWidth: 2,
		// 				borderRadius: 5,
		// 				padding: 12,
		// 			}}
		// 		/>
		// 	);
		// console.log(isDigitFocused);
		return (
			<View key={index} style={styles.codeInputFocused}>
				{/* codeInputText */}
				<Text
					style={{
						fontSize: 22,
						fontWeight: "bold",
						textAlign: "center",
						color: COLORS.white,
					}}
				>
					{digit}
				</Text>
			</View>
		);
	};
	return (
		<View
			style={{
				flex: 1,
				alignItems: "center",
				justifyContent: "center",
				marginVertical: 30,
			}}
		>
			<Pressable
				style={{
					width: "70%",
					flexDirection: "row",
					justifyContent: "space-between",
				}}
				onPress={handleOnPress}
			>
				{codeDigitsArray.map(toCodeDigitInput)}
			</Pressable>
			<TextInput
				ref={textInputRef}
				value={code}
				onChangeText={setCode}
				onSubmitEditing={handleOnBlur}
				keyboardType="number-pad"
				returnKeyType="done"
				textContentType="oneTimeCode"
				maxLength={maxLength}
				style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
			/>
		</View>
	);
};

export default CodeInputField;

const styles = StyleSheet.create({
	codeInputFocused: {
		borderColor: COLORS.white,
		minWidth: "15%",
		borderWidth: 2,
		borderRadius: 5,
		padding: 12,
	},
	codeInput: {
		borderColor: COLORS.black,
	},
});
