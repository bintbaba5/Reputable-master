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

import { Octicons, Fontisto } from "@expo/vector-icons";
const PiechartResult = ({
	subCategory,
	FeedbackData,
	Feedback,
	navigation,
	pressableEnabled = true,
}) => {
	const [selectedCategory, setSelectedCategory] = useState(null);
	const [selectedDescription, setSelectedDescription] = useState(null);
	const [endAngle, setEndAngle] = useState(0);
	const personalRef = useRef();
	useEffect(() => {
		setTimeout(() => {
			setEndAngle(360);
		}, 300);
	}, []);

	let subCategoryColor = subCategory?.map((item) => {
		return item.color;
	});

	function setSelectCategoryByName(name) {
		let category = subCategory.filter((a) => a.title == name);
		setSelectedCategory(category[0]);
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
				<VictoryPie
					animate={{
						duration: 1000,
						easing: "cubic",
					}}
					endAngle={endAngle}
					padAngle={({ datum }) => datum.y}
					innerRadius={100}
					colorScale={subCategoryColor}
					data={FeedbackData?.Percentage}
					labels={FeedbackData?.Percentage}
					radius={(props) =>
						selectedCategory &&
						selectedCategory.title == subCategory[props.index].title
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
												let categoryName = subCategory[props.index].title;
												setSelectCategoryByName(
													pressableEnabled ? categoryName : null
												);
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
				<View
					style={{
						position: "absolute",
						top: selectedCategory ? "32%" : "42%",
						left: "42%",
					}}
				>
					<Text
						style={{
							...FONTS.h1,
							color: COLORS.white,
							textAlign: "center",
						}}
					>
						{Feedback == "Self" ? "Your" : FeedbackData?.FeedbackCount}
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
				{selectedCategory
					? showDescription()
					: pressableEnabled
					? infoDescription()
					: null}
			</View>
		);
	}

	function showDescription() {
		return (
			<View style={{}}>
				<View
					style={{
						flexDirection: "row",
						paddingLeft: 20,
					}}
				>
					<Octicons
						name={"ruby"}
						size={25}
						color={selectedCategory?.color}
						style={{
							alignItems: "center",
							justifyContent: "center",
						}}
					/>

					<Text
						style={{ fontSize: 20, fontWeight: "bold", color: COLORS.white }}
					>
						{" "}
						{selectedCategory?.title}
					</Text>
				</View>
				<View
					style={{
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "center",
					}}
				>
					<Text
						style={{
							...FONTS.body3,
							color: COLORS.white,
							textAlign: "justify",
							width: "90%",
						}}
					>
						{selectedCategory?.description}
					</Text>
				</View>
			</View>
		);
	}

	function infoDescription() {
		return (
			<View style={{ position: "absolute", top: "96%", left: "5%", right: 0 }}>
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
					bottom: selectedCategory ? "23%" : 45,
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<TouchableOpacity
					onPress={() =>
						navigation.navigate("FeedbackLogs", {
							logs: FeedbackData?.FeedbackLog,
							type: Feedback,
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
		<View style={{ flex: 1, backgroundColor: COLORS.primary }}>
			<View>
				<Text style={{ color: COLORS.white, ...FONTS.h2, textAlign: "center" }}>
					{Feedback} Assessment
				</Text>
			</View>
			{selectedCategory ? null : subCategoryList()}
			{pieChartResult()}
			{pressableEnabled ? feedbackLogs() : null}
		</View>
	);
};

export default PiechartResult;

const styles = StyleSheet.create({});
