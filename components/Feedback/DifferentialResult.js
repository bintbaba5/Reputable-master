import {
	StyleSheet,
	Text,
	View,
	TouchableOpacity,
	Image,
	Dimensions,
} from "react-native";
import React, { useState, useRef } from "react";
import {
	VictoryChart,
	VictoryGroup,
	VictoryBar,
	VictoryTheme,
	VictoryLabel,
	VictoryAxis,
} from "victory-native";
import ViewShot, { captureRef } from "react-native-view-shot";
import { COLORS, FONTS, SIZES } from "../../constants";

const DifferentialResult = ({
	subCategory,
	FeedbackData,
	setViewMode,
	showDescription = true,
}) => {
	const [selectedCategory, setSelectedCategory] = useState(null);
	const [selectedDescription, setSelectedDescription] = useState(null);
	let Title = subCategory?.map((item) => {
		return item.title;
	});
	// let color = subCategory?.map((item) => {
	// 	// console.log(item.color);
	// 	return item;
	// });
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
	function differentialCatagory(personal, other) {
		let subCategoryTitle = subCategory?.map((item) => {
			return item.title;
		});
		let subtractedFromPersonal = personal.map(function (item, index) {
			return item - other[index];
		});
		let subtractedFromOthers = other.map(function (item, index) {
			return item - personal[index];
		});

		let maxPersonal = Math.max(...subtractedFromPersonal);
		let maxOthers = Math.max(...subtractedFromOthers);
		if (maxPersonal >= maxOthers) {
			const index = subtractedFromPersonal.indexOf(maxPersonal);
			let result = `higher on ${subCategoryTitle[index]}`;
			return result;
		} else {
			const index = subtractedFromOthers.indexOf(maxOthers);
			let result = `lower on ${subCategoryTitle[index]}`;
			return result;
		}
	}

	function calculatedAlign(calculatedDifference) {
		if (calculatedDifference <= 20) {
			let result = `strongly aligned`;
			return result;
		} else if (calculatedDifference <= 50) {
			let result = `somehow aligned`;
			return result;
		} else if (calculatedDifference > 50) {
			let result = `not aligned`;
			return result;
		} else {
			let result = `not aligned`;
			return result;
		}
	}

	function differentialAlign(personal, other) {
		let subtractedFromPersonal = personal.map(function (item, index) {
			return item - other[index];
		});
		let subtractedFromOthers = other.map(function (item, index) {
			return item - personal[index];
		});

		let maxPersonal = Math.max(...subtractedFromPersonal);
		let maxOthers = Math.max(...subtractedFromOthers);
		if (maxPersonal >= maxOthers) {
			let calculatedDifference = maxPersonal - maxOthers;
			let result = calculatedAlign(calculatedDifference);
			return result;
		} else {
			let calculatedDifference = maxOthers - maxPersonal;
			let result = calculatedAlign(calculatedDifference);
			return result;
		}
	}

	function barChartResult() {
		return (
			<VictoryChart
				theme={VictoryTheme.grayscale}
				// domainPadding={{ y: 10 }}

				// width={420}
				width={SIZES.mobileWidth}
				height={400}
				singleQuadrantDomainPadding={{ x: false }}
				// scale={{ x: "linear" }}
				// standalone={true}
				domainPadding={{ x: 25 }}
				// horizontal

				// polar
			>
				<VictoryGroup
					offset={25}
					animate={{
						duration: 1000,
						onLoad: { duration: 700 },
					}}
					// categories={{
					//   x: labels,
					// }}
					// labelComponent={<VictoryLabel angle={-90} textAnchor="end" />}
					// colorScale={"qualitative"}
					// domain={{ x: [1, 3], y: [1, 100] }}
					// containerComponent={<VictoryContainer responsive={false} />}
					horizontal
				>
					{FeedbackData?.Personal?.Average.length ? (
						<VictoryBar
							style={{
								data: {
									fill: "white",
									width: 20,
								},
								labels: { fill: COLORS.black, fontSize: SIZES.body3 },
							}}
							data={FeedbackData?.Personal?.Average}
							labels={Title}
							labelComponent={<VictoryLabel textAnchor="end" dx={-10} />}
						/>
					) : null}
					{FeedbackData?.Others?.Average.length ? (
						<VictoryBar
							style={{
								data: { fill: "black", width: 20 },
								labels: { fill: COLORS.white, fontSize: SIZES.body3 },
							}}
							data={FeedbackData?.Others?.Average}
							labels={Title}
							labelComponent={<VictoryLabel textAnchor="end" dx={-10} />}
						/>
					) : null}
					<VictoryAxis
						dependentAxis
						// offsetX={70}
						offsetY={50}
						style={{
							axis: { stroke: "transparent" },
							ticks: { stroke: "transparent" },
							tickLabels: { fill: "black" },
						}}
					/>

					{/* <VictoryScatter data={PersonalAverage} /> */}
				</VictoryGroup>
			</VictoryChart>
		);
	}

	function barChartIndicator() {
		return (
			<View
				style={{
					flexDirection: "row",
					padding: 10,
					justifyContent: "space-between",
					alignItems: "flex-end",
					width: "90%",
					position: "absolute",
					top: "0%",
					// left: "10%",
				}}
			>
				{/* Title */}
				<View
					style={{
						flexDirection: "row",

						paddingHorizontal: 30,
					}}
				>
					<View
						style={{
							width: 24,
							height: 24,
							backgroundColor: COLORS.white,
							// opacity: 0.4,
							borderRadius: 5,
							marginRight: 15,
						}}
					></View>
					<Text style={{ color: COLORS.white, ...FONTS.h3 }}>
						Self Assessment
					</Text>
				</View>

				<View
					style={{
						flexDirection: "row",
					}}
				>
					<View
						style={{
							width: 24,
							height: 24,
							backgroundColor: COLORS.black,
							// opacity: 0.4,
							borderRadius: 5,
							marginRight: 15,
						}}
					></View>
					<Text style={{ color: COLORS.white, ...FONTS.h3 }}>
						Others Feedback{" "}
					</Text>
				</View>
			</View>
		);
	}

	function resultDescription() {
		return (
			<View style={{ flexDirection: "row", position: "relative" }}>
				{!FeedbackData?.Others?.Average.length &&
				!FeedbackData?.Personal?.Average.length ? (
					<Text
						style={{
							...FONTS.body3,
							color: COLORS.white,
							textAlign: "center",
						}}
					>
						Sorry! You haven't take a questionnare or get a feedback for
						differential result
					</Text>
				) : !FeedbackData?.Personal?.Average.length ? (
					<Text
						style={{
							...FONTS.body3,
							color: COLORS.white,
							textAlign: "center",
						}}
					>
						Sorry! You have to take a questionnare to get a differential result
					</Text>
				) : !FeedbackData?.Others?.Average.length ? (
					<Text
						style={{
							...FONTS.body3,
							color: COLORS.white,
							textAlign: "center",
						}}
					>
						Sorry! You have to get a feedback to get a differential result
					</Text>
				) : (
					<Text
						style={{
							...FONTS.body3,
							color: COLORS.white,
							textAlign: "center",
						}}
					>
						Our algorithm shows that your self assessment versus other's
						assessment of your personality{" "}
						{differentialAlign(
							FeedbackData?.Personal?.Average,
							FeedbackData?.Others?.Average
						)}
						. Differential analysis shows that you rate your self {}
						{differentialCatagory(
							FeedbackData?.Personal?.Average,
							FeedbackData?.Others?.Average
						)}{" "}
						than other's assessment.
					</Text>
				)}
			</View>
		);
	}

	return (
		<View style={{ backgroundColor: COLORS.primary }}>
			{barChartResult()}

			{barChartIndicator()}
			{showDescription ? resultDescription() : null}
		</View>
	);
};

export default DifferentialResult;

const styles = StyleSheet.create({});
