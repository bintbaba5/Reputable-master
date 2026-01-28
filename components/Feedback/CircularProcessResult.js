import {
	StyleSheet,
	Text,
	View,
	TouchableOpacity,
	ScrollView,
	TouchableWithoutFeedback,
	Alert,
} from "react-native";
import React, { useState } from "react";
import CircularProgress from "react-native-circular-progress-indicator";
import { COLORS, SIZES } from "../../constants";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const CircularProcessResult = ({
	setModalVisible,
	questionnaireData,
	category,
	result,
	receiverFullName,
}) => {
	return (
		<TouchableOpacity
			style={{
				flex: 1,
				padding: 10,
				justifyContent: "center",
				alignItems: "flex-end",
				marginTop: "20%",
				// opacity: 0.9,
				elevation: 8,
			}}
			activeOpacity={1}
			onPressOut={() => {
				setModalVisible(false);
			}}
		>
			<TouchableOpacity
				style={{
					justifyContent: "center",
					alignItems: "center",

					backgroundColor: COLORS.white,
					borderRadius: 10,
					marginBottom: 10,
				}}
				onPress={() => {
					setModalVisible(false);
				}}
			>
				<View
					style={{
						flexDirection: "row",
						height: 40,
						width: 40,
						justifyContent: "center",
						alignItems: "center",
					}}
				>
					<Icon name="close" color={COLORS.black} size={20} />
				</View>
			</TouchableOpacity>
			<ScrollView directionalLockEnabled={true} contentContainerStyle={{}}>
				<TouchableWithoutFeedback>
					<View
						style={{
							flex: 1,
							alignItems: "center",
							justifyContent: "center",

							borderRadius: 10,
							backgroundColor: COLORS.white,
						}}
					>
						<Text style={{ fontSize: 24, fontWeight: "bold" }}>
							{receiverFullName}
						</Text>
						<Text style={{ fontSize: 20, fontWeight: "500" }}>
							{questionnaireData[category]?.title}
						</Text>

						<View
							style={{
								flexDirection: "row",
								flexWrap: "wrap",
								alignSelf: "center",
								justifyContent: "space-evenly",
							}}
						>
							{questionnaireData[category]?.subcategory.map((item, index) => {
								return (
									<View
										key={item.id}
										style={{ flexDirection: "row", width: "50%" }}
									>
										<TouchableOpacity
											key={item.id}
											style={{ padding: 5 }}
											onPress={() => {
												Alert.alert(item.title, item.description, [
													{
														text: "OK",
														onPress: () => console.log("OK Pressed"),
													},
												]);
											}}
										>
											<CircularProgress
												value={parseInt(result[index])}
												// radius={420 / 5}
												radius={SIZES.mobileWidth / 5}
												duration={2000}
												progressValueColor={"black"}
												// maxValue={200}
												title={item.title}
												titleColor={item.color}
												titleStyle={{
													fontSize: 15,
													fontWeight: "bold",
												}}
												valueSuffix={"%"}
												activeStrokeColor={item.color}
												inActiveStrokeColor={"lightgray"}
												inActiveStrokeWidth={6}
												progressValueFontSize={27}
											/>
										</TouchableOpacity>
									</View>
								);
							})}
						</View>
						<View style={{ flexDirection: "row", marginBottom: 10 }}>
							<Icon name="information-variant" size={20} />
							<Text
								style={{
									fontSize: 14,
									color: COLORS.black,
									// padding: 10,
								}}
							>
								Click The circle for Description
							</Text>
						</View>
					</View>
				</TouchableWithoutFeedback>
			</ScrollView>
		</TouchableOpacity>
	);
};

export default CircularProcessResult;

const styles = StyleSheet.create({});
