import React, { useState, useEffect, useContext, memo } from "react";
import {
	View,
	Text,
	FlatList,
	StyleSheet,
	TouchableOpacity,
	ScrollView,
	LogBox,
} from "react-native";
import Moment from "moment";
import { VictoryPie } from "victory-native";
import { ActivityIndicator } from "react-native";

import { COLORS, FONTS, SIZES } from "../constants";
import { Context } from "../components/globalContext";
import fetchFeedback from "../utils/FeedbackData";
import { AntDesign } from "@expo/vector-icons";

const MemoizedFlatList = memo(FlatList);
const MemoizedScrollView = memo(ScrollView);

const FeedbackScreen = ({ navigation }) => {
	const globalContext = useContext(Context);
	const { domain, userObj, questionnaireData } = globalContext;
	const [feedbackData, setFeedbackData] = useState([]);
	const [loading, setLoading] = useState(true);
	const [showMoreFeedbacks, setShowMoreFeedbacks] = useState(false);
	const [showMoreCharts, setShowMoreCharts] = useState(false);
	const feedbackGiven = feedbackData?.feedback_given?.FeedbackGiven;
	const questionnaire = showMoreCharts
		? questionnaireData
		: questionnaireData.slice(0, -1);

	useEffect(() => {
		fetchFeedback(domain, userObj?.user?.id, setFeedbackData, setLoading);
		LogBox.ignoreLogs([
			"VirtualizedLists should never be nested inside plain ScrollViews with the same orientation because it can break windowing and other functionality - use another VirtualizedList-backed container instead. ",
		]);
	}, [showMoreFeedbacks]);

	const renderCatagory = (catagoryId) => {
		let catagory = questionnaireData.find((item) => item.id === catagoryId);
		return catagory ? catagory.title : "";
	};

	const renderFeedbackItem = ({ item }) => (
		<View style={styles.feedbackItemContainer}>
			<Text style={styles.receiverName}>
				{item?.feedbackReciever?.first_name} {item?.feedbackReciever?.last_name}
			</Text>
			<Text style={styles.category}>{renderCatagory(item.Catagory)}</Text>
			<Text style={styles.time}>{Moment(item.created_at).format("LLL")}</Text>
		</View>
	);

	const renderPieChart = (data, subCategory, Feedback, FeedbackCount) => {
		let subCategoryColor = subCategory?.map((item) => item.color);

		return (
			<View style={{ width: 300 }}>
				<VictoryPie
					data={data}
					colorScale={subCategoryColor}
					labels={data}
					labelRadius={85}
					width={350}
					height={350}
					innerRadius={70}
					style={{
						labels: { fill: "white", ...FONTS.body3 },
					}}
				/>
				<View
					style={{
						position: "absolute",
						top: "41%",
						left: "47%",
					}}
				>
					<Text
						style={{
							...FONTS.h1,
							color: COLORS.white,
							textAlign: "center",
						}}
					>
						{Feedback == "Self" ? "Your" : FeedbackCount}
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
	};

	const subCategoryList = (subCategory) => {
		return (
			<View
				style={{
					paddingTop: 5,
					flexDirection: "row",
					flexWrap: "wrap",
					alignSelf: "center",
					justifyContent: "space-evenly",
				}}
			>
				{subCategory.map((item) => (
					<View
						key={item.id}
						style={{ flexDirection: "row", alignItems: "center" }}
					>
						<View
							style={{
								width: 15,
								height: 15,
								backgroundColor: item.color,
								borderRadius: 10,
								marginRight: 5,
							}}
						/>
						<Text
							style={{
								color: COLORS.white,
								fontSize: 16,
								fontWeight: "500",
							}}
						>
							{item.title}
						</Text>
					</View>
				))}
			</View>
		);
	};

	const renderHeader = () => {
		return (
			<View style={styles.headerContainer}>
				<View>
					<Text style={styles.headerText}>Feedback's you have given</Text>
					<Text style={styles.subHeaderText}>History</Text>
				</View>
			</View>
		);
	};

	const handlePiechart = (category) => {
		const feedback = feedbackData[`${category.title}`];
		return (
			<>
				{feedback ? (
					<>
						{Object.keys(feedback)
							.reverse()
							.map((item, index) => (
								<View key={index}>
									{feedback[item]?.Percentage.length ? (
										renderPieChart(
											feedback[item]?.Percentage,
											category?.subcategory,
											item == "personal" ? "Self" : "Others",
											feedback[item]?.FeedbackCount
										)
									) : (
										<View style={{ marginHorizontal: 20 }}>
											<Text style={styles.emptyFeedbackText}>
												{item == "personal"
													? `No ${category?.title} feedback taken`
													: `No ${category?.title} feedback received`}
											</Text>
										</View>
									)}
								</View>
							))}
					</>
				) : null}
			</>
		);
	};

	const showMoreDetails = (route) => {
		return (
			<TouchableOpacity
				onPress={() => navigation.navigate(route)}
				style={{ flexDirection: "row", justifyContent: "center" }}
			>
				<Text
					style={{
						color: COLORS.white,
						...FONTS.h3,
						marginVertical: 10,
						textAlign: "center",
					}}
				>
					Show more details
				</Text>
				<AntDesign
					name={"rightcircleo"}
					size={20}
					color={COLORS.white}
					style={{ marginVertical: 10, paddingHorizontal: 10 }}
				/>
			</TouchableOpacity>
		);
	};

	const showMoreOrLess = (showMore, setShowMore) => {
		return (
			<TouchableOpacity onPress={() => setShowMore(!showMore)}>
				<Text
					style={{
						color: COLORS.white,
						...FONTS.h3,
						// textAlign: "center",
						marginVertical: 10,
					}}
				>
					{showMore ? "Show Less" : "Show More"}
				</Text>
			</TouchableOpacity>
		);
	};

	return (
		<View style={styles.container}>
			{loading ? (
				<ActivityIndicator
					visible={loading}
					size="large"
					color={COLORS.white}
					textContent={"fetching..."}
					textStyle={{ color: COLORS.white }}
					style={styles.loadingIndicator}
				/>
			) : (
				<View>
					<MemoizedScrollView showsVerticalScrollIndicator={false}>
						<>
							{renderHeader()}
							<View style={styles.feedbackContainer}>
								<MemoizedFlatList
									data={
										showMoreFeedbacks
											? feedbackGiven
											: feedbackGiven?.slice(0, 4)
									}
									keyExtractor={(item) => item.id.toString()}
									renderItem={renderFeedbackItem}
									ListEmptyComponent={
										<Text style={styles.emptyFeedbackText}>
											No feedback given
										</Text>
									}
								/>
								<View
									style={{
										flexDirection: "row",
										justifyContent: "space-between",
									}}
								>
									{showMoreOrLess(showMoreFeedbacks, setShowMoreFeedbacks)}
									{showMoreDetails("FeedbackGiven")}
								</View>
							</View>
							<View style={styles.chartContainer}>
								<View style={styles.chartHeader}>
									<Text style={styles.chartHeaderText}>Feedback Summary</Text>
									{showMoreOrLess(showMoreCharts, setShowMoreCharts)}
								</View>

								<View>
									{questionnaire.map((category) => (
										<View key={category?.id} style={styles.chartItem}>
											{category?.id != 1 ? (
												<>
													<Text style={styles.chartTitle}>
														{category?.title} Traits
													</Text>
													<ScrollView
														horizontal
														showsHorizontalScrollIndicator={false}
													>
														{handlePiechart(category)}
													</ScrollView>
													{subCategoryList(category?.subcategory)}
												</>
											) : null}
										</View>
									))}
									{showMoreDetails("FeedbackRecieved")}
								</View>
							</View>
						</>
					</MemoizedScrollView>
				</View>
			)}
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingTop: 30,
		backgroundColor: COLORS.primary,
	},
	headerContainer: {
		paddingHorizontal: SIZES.padding,
		paddingVertical: SIZES.padding,
	},
	headerText: {
		color: COLORS.white,
		...FONTS.h2,
	},
	subHeaderText: {
		...FONTS.h3,
		color: COLORS.gray,
	},
	feedbackContainer: {
		paddingHorizontal: SIZES.padding,
	},
	feedbackItemContainer: {
		flex: 1,
		marginRight: 5,
		padding: 10,
		marginVertical: 5,
		backgroundColor: "#FFFFFF",
		borderRadius: 8,
		elevation: 2,
		flexDirection: "row",
		justifyContent: "space-between",
	},
	receiverName: {
		fontSize: 16,
		fontWeight: "bold",
		marginBottom: 5,
	},
	category: {
		fontSize: 14,
		color: "#888888",
	},
	time: {
		fontSize: 12,
		color: "#888888",
	},
	emptyFeedbackText: {
		color: COLORS.white,
		...FONTS.body2,
		textAlign: "center",
		marginVertical: 20,
	},
	loadingIndicator: {
		marginTop: 20,
	},
	chartContainer: {
		paddingHorizontal: SIZES.padding,
		marginTop: 20,
	},
	chartHeader: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 10,
	},
	chartHeaderText: {
		color: COLORS.white,
		...FONTS.h2,
	},
	chartItem: {
		marginBottom: 20,
	},
	chartTitle: {
		color: COLORS.white,
		...FONTS.h1,
		fontWeight: "bold",
		textAlign: "center",
		marginBottom: 10,
	},
});

export default FeedbackScreen;
