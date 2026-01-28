import {
	StyleSheet,
	Text,
	View,
	TouchableOpacity,
	Dimensions,
} from "react-native";
import React, { useState, useRef, useEffect } from "react";
import { VictoryPie } from "victory-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { Svg } from "react-native-svg";
import ViewShot, { captureRef } from "react-native-view-shot";
import { COLORS, FONTS, SIZES } from "../../constants";
const OthersResult = ({ subCategory, FeedbackData, navigation }) => {
	const [selectedCategory, setSelectedCategory] = useState(null);
	const [selectedDescription, setSelectedDescription] = useState(null);
	const [endAngle, setEndAngle] = useState(0);
	const othersRef = useRef();
	let subCategoryColor = subCategory?.map((item) => {
		return item.color;
	});
	let subCategoryTitle = subCategory?.map((item) => {
		return item.title;
	});
	useEffect(() => {
		setTimeout(() => {
			setEndAngle(360);
		}, 600);
	}, []);
	function setSelectCategoryByName(name) {
		let description = [];
		let subCategoryDescription = subCategory?.map((item) => {
			if (item.title == name) {
				description = [item.description];
			}
		});
		let subCategoryTitle = subCategory?.map((item) => {
			return item.title;
		});

		let category = subCategoryTitle.filter((a) => a == name);

		setSelectedCategory(category[0]);
		setSelectedDescription(description[0]);
	}

	function subCategoryList() {
		return (
			<View
				style={{
					paddingTop: 10,
					flexDirection: "row",
					flexWrap: "wrap",
					alignSelf: "center",
					justifyContent: "space-evenly",
					width: "90%",
				}}
			>
				{subCategory.map((item) => (
					<View
						key={item.id}
						style={{ flexDirection: "row", width: "39%", paddingBottom: 8 }}
					>
						<View
							style={{
								height: 20,
								width: 20,
								backgroundColor: item.color,
								alignItems: "center",
								justifyContent: "space-between",
								borderRadius: 10,
							}}
						/>
						<Text
							style={{
								color: COLORS.white,
								fontSize: 16,
								fontWeight: "500",
							}}
						>
							{" "}
							{item.title}
						</Text>
					</View>
				))}
			</View>
		);
	}

	function pieChartResult() {
		return (
			<View style={{ flex: 1 }}>
				<Svg>
					<VictoryPie
						animate={{
							duration: 2000,
							easing: "cubic",
						}}
						endAngle={endAngle}
						padAngle={({ datum }) => datum.y}
						innerRadius={100}
						colorScale={subCategoryColor}
						data={FeedbackData?.Others?.Average}
						labels={FeedbackData?.Others?.Percentage}
						radius={(props) =>
							selectedCategory &&
							selectedCategory == subCategoryTitle[props.index]
								? 480 * 0.4
								: 465 * 0.4 - 10
						}
						labelRadius={({ innerRadius }) => (520 * 0.4 + innerRadius) / 2.5}
						// width={410}
						width={SIZES.mobileWidth - 10}
						height={400}
						events={[
							{
								target: "data",
								eventHandlers: {
									onPress: () => {
										return [
											{
												target: "labels",
												mutation: (props) => {
													let categoryName = subCategoryTitle[props.index];
													setSelectCategoryByName(categoryName);
												},
											},
										];
									},
								},
							},
						]}
						style={{
							labels: { fill: "white", ...FONTS.body3 },
						}}
					/>
				</Svg>
				<View style={{ position: "absolute", top: "42%", left: "42%" }}>
					<Text
						style={{
							...FONTS.h1,
							color: COLORS.white,
							textAlign: "center",
						}}
					>
						{FeedbackData?.Others?.FeedbackCount}
					</Text>
					<Text
						style={{
							...FONTS.body3,
							color: COLORS.white,
							textAlign: "center",
						}}
					>
						Feedback
					</Text>
				</View>
			</View>
		);
	}

	function showDescription() {
		return (
			<View
				style={{
					position: "absolute",
					top: "92%",
					left: "5%",
					right: 0,
				}}
			>
				<View style={{ flexDirection: "row" }}>
					<Text
						style={{
							...FONTS.body3,
							color: COLORS.white,
						}}
					>
						{selectedDescription}
					</Text>
				</View>
				<View style={{ flexDirection: "row", justifyContent: "space-between" }}>
					<View style={{ flexDirection: "row", marginBottom: 10 }}>
						<Icon name="information-variant" size={25} color={COLORS.white} />
						<Text
							style={{
								fontSize: 16,
								color: COLORS.white,
								// padding: 10,
							}}
						>
							Click the circle for description
						</Text>
					</View>
				</View>
			</View>
		);
	}

	function feedbackLogs() {
		return (
			<View
				style={{
					position: "absolute",
					right: 10,
					bottom: 45,
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<TouchableOpacity
					onPress={() =>
						navigation.navigate("FeedbackLogs", {
							logs: FeedbackData?.Others?.FeedbackLog,
							type: "Others",
						})
					}
					style={{
						width: 50,
						height: 50,
						alignItems: "center",
						justifyContent: "center",
					}}
				>
					<Icon name="history" size={35} color={COLORS.white} />
				</TouchableOpacity>
			</View>
		);
	}

	return (
		<View style={{ flex: 1, flexDirection: "row" }}>
			<ViewShot
				ref={othersRef}
				options={{
					fileName: "Others Feedback",
					format: "jpg",
					quality: 1.0,
				}}
				style={{ backgroundColor: COLORS.primary }}
			>
				<View>
					<Text
						style={{ color: COLORS.white, ...FONTS.h2, textAlign: "center" }}
					>
						Others Feedback
					</Text>
				</View>
				{subCategoryList()}
				{pieChartResult()}
			</ViewShot>
			{feedbackLogs()}
			{/* {showDescription()} */}
		</View>
	);
};

export default OthersResult;

const styles = StyleSheet.create({});
