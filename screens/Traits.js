import React, { useState, useEffect, useContext } from "react";
import {
	View,
	Text,
	SafeAreaView,
	StatusBar,
	TouchableOpacity,
	Animated,
} from "react-native";
import { Context } from "../components/globalContext";
import AnimationLoader from "../components/AnimationLoader";
import { COLORS } from "../constants";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
	Questions,
	// ResultCalculation,
	ResultModal,
	Options,
	ResultCalculation,
} from "../components/Traits";
import Navbar from "../components/NavBar";
import HandleNotification from "../components/HandleNotification";
import StoreResult from "../utils/hooks";
import Sentry from "../utils/Sentry";

// import CircularProgressDetail from "./../components/CircularProgress";
const Traits = ({ navigation, route }) => {
	const { category, receiver, notificationToken } = route.params;
	const globalContext = useContext(Context);
	const { domain, userObj, NotificationDomain, questionnaireData } =
		globalContext;
	const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
	const [currentOptionSelected, setCurrentOptionSelected] = useState(null);
	const [allAnswers, setAllAnswers] = useState([]);
	const [score, setScore] = useState(0);
	const [showNextButton, setShowNextButton] = useState(false);
	const [showPrevButton, setShowPrevButton] = useState(false);
	const [showScoreModal, setShowScoreModal] = useState(false);
	const [showDetailScoreModal, setShowDetailScoreModal] = useState(false);
	const [question, setQuestion] = useState(category?.questions);
	const [subCategoryAverage, setSubCategoryAverage] = useState([]);
	const [subCategoryPercentage, setSubCategoryPercentage] = useState([]);
	const [isLoaded, setIsLoaded] = useState(false);
	const [progress, setProgress] = useState(new Animated.Value(0));
	const [subCategoryPieChartData, setSubCategoryPieChartData] = useState([]);
	// console.log(category?.subcategory.length);
	const timeEnd = () => {
		setTimeout(() => {}, 3000);
	};
	timeEnd();

	useEffect(() => {
		async function loadData() {
			if (receiver) {
				const item = questionnaireData.find((item) => item.id === 1);
				if (item) {
					const merged = [...item.questions, ...(category?.questions || [])];
					setQuestion(merged);
				}
			} else {
				setQuestion(category?.questions || []);
			}

			const savedState = await AsyncStorage.getItem("traitSaveState");
			const json = JSON.parse(savedState);
			if (json.categoryId === category.id && !receiver) {
				setAllAnswers(json.Answers);
				setCurrentQuestionIndex(json.questionIndex);
			} else {
				const store = {
					categoryId: 0,
					questionIndex: 0,
					Answers: [],
				};
				await AsyncStorage.setItem("traitSaveState", JSON.stringify(store));
			}
		}

		loadData();
	}, []);

	const resultCalculation = (allAnswer) => {
		const result = ResultCalculation(allAnswer, category, receiver);

		setSubCategoryAverage(result.average);
		setSubCategoryPieChartData(result.Piechart);
		setSubCategoryPercentage(result.percentage);
	};

	const handleResult = async () => {
		let AllScore = subCategoryAverage.toString();
		let feedbackGiver = `${userObj?.user?.first_name} ${userObj?.user?.last_name}`;

		StoreResult(
			AllScore,
			feedbackGiver,
			subCategoryAverage,
			category,
			domain,
			userObj,
			receiver,
			notificationToken
		);
		{
			receiver && subCategoryAverage.length
				? Sentry.Native.captureMessage(
						`${category.title} Feedback given to ${receiver?.email} from ${userObj?.user?.email}`,
						"info"
				  )
				: subCategoryAverage.length
				? Sentry.Native.captureMessage(
						`${category.title} trait feedback stored`,
						"info"
				  )
				: null;
		}
		if (receiver?.id && AllScore !== null) {
			HandleNotification(
				`You have received ${category.title} trait feedback`,
				`${feedbackGiver} has given you feedback on ${category.title} triat`,
				notificationToken,
				{ data: "FeedbackRecieved" }
			);
		}
	};

	useEffect(() => {
		handleResult();
	}, [showScoreModal]);

	const handleNext = () => {
		// Check if it is the last question
		if (currentQuestionIndex == question.length - 1) {
			let store = {
				categoryId: 0,
				questionIndex: 0,
				Answers: [],
			};
			// Show Score Modal
			setShowScoreModal(true);
			setAllAnswers([currentOptionSelected.value, ...allAnswers]);
			AsyncStorage.setItem("traitSaveState", JSON.stringify(store));
			resultCalculation([currentOptionSelected.value, ...allAnswers]);
		} else {
			let Next = currentQuestionIndex + 1;
			let store = {
				categoryId: category.id,
				questionIndex: Next,
				Answers: [currentOptionSelected.value, ...allAnswers],
			};
			setAllAnswers([currentOptionSelected.value, ...allAnswers]);
			setCurrentQuestionIndex(currentQuestionIndex + 1);
			AsyncStorage.setItem("traitSaveState", JSON.stringify(store));

			setCurrentOptionSelected(null);
			// setIsOptionsDisabled(false);
			setShowNextButton(false);
		}
		Animated.timing(progress, {
			toValue: currentQuestionIndex + 1,
			duration: 1000,
			useNativeDriver: false,
		}).start();
	};

	const handlePrev = () => {
		if (currentQuestionIndex == 0) {
			setShowPrevButton(false);
		} else {
			let store = {
				categoryId: category.id,
				questionIndex: currentQuestionIndex - 1,
				Answers: allAnswers.slice(0, -1),
			};
			setAllAnswers(allAnswers.slice(0, -1));

			setCurrentQuestionIndex(currentQuestionIndex - 1);

			setCurrentOptionSelected(null);
			// setIsOptionsDisabled(false);
			setShowNextButton(false);
			AsyncStorage.setItem("traitSaveState", JSON.stringify(store));
			Animated.timing(progress, {
				toValue: currentQuestionIndex - 1,
				duration: 1000,
				useNativeDriver: false,
			}).start();
		}
	};

	// Next Button
	const renderNextButton = () => {
		if (showNextButton) {
			return (
				<TouchableOpacity
					onPress={handleNext}
					style={{
						marginTop: 20,
						width: "100%",
						backgroundColor: COLORS.accent,
						padding: 20,
						borderRadius: 5,
					}}
				>
					<Text
						style={{ fontSize: 20, color: COLORS.white, textAlign: "center" }}
					>
						Next
					</Text>
				</TouchableOpacity>
			);
		} else {
			return null;
		}
	};

	const NavigationButtons = () => {
		if (showPrevButton && showNextButton) {
			return (
				<View
					style={{
						flex: 1,
						width: "100%",
						position: "absolute",
						padding: 10,
						bottom: 0,
						alignItems: "center",
						flexDirection: "row",
						justifyContent: "space-between",
					}}
				>
					<TouchableOpacity
						onPress={handlePrev}
						style={{
							marginTop: 20,
							width: 170,
							backgroundColor: COLORS.success,
							padding: 20,
							borderRadius: 5,
						}}
					>
						<Text
							style={{
								fontSize: 20,
								color: COLORS.white,
								textAlign: "center",
							}}
						>
							Previous
						</Text>
					</TouchableOpacity>
					<TouchableOpacity
						onPress={handleNext}
						style={{
							marginTop: 20,
							width: 170,
							backgroundColor: COLORS.accent,
							padding: 20,
							borderRadius: 5,
						}}
					>
						<Text
							style={{
								fontSize: 20,
								color: COLORS.white,
								textAlign: "center",
							}}
						>
							Next
						</Text>
					</TouchableOpacity>
				</View>
			);
		} else if (showNextButton) {
			return (
				<View
					style={{
						position: "absolute",
						bottom: 0,

						width: "100%",
						padding: 10,
						justifyContent: "center",
					}}
				>
					<TouchableOpacity
						onPress={handleNext}
						style={{
							backgroundColor: COLORS.accent,
							padding: 20,
							borderRadius: 5,
						}}
					>
						<Text
							style={{ fontSize: 20, color: COLORS.white, textAlign: "center" }}
						>
							Next
						</Text>
					</TouchableOpacity>
				</View>
			);
		} else if (showPrevButton) {
			return (
				<View
					style={{
						position: "absolute",
						bottom: 0,

						width: "100%",
						padding: 10,
						justifyContent: "center",
					}}
				>
					<TouchableOpacity
						onPress={handlePrev}
						style={{
							backgroundColor: COLORS.success,
							padding: 20,
							borderRadius: 5,
						}}
					>
						<Text
							style={{ fontSize: 20, color: COLORS.white, textAlign: "center" }}
						>
							Previous
						</Text>
					</TouchableOpacity>
				</View>
			);
		} else {
			return null;
		}
	};

	// Check progress bar width
	const progressAnim = progress.interpolate({
		inputRange: [0, question.length],
		outputRange: ["0%", "100%"],
	});

	const renderProgressBar = () => {
		return (
			<View
				style={{
					width: "100%",
					height: 20,
					borderRadius: 20,
					backgroundColor: "#00000020",
				}}
			>
				<Animated.View
					style={[
						{
							height: 20,
							borderRadius: 20,
							backgroundColor: COLORS.accent,
						},
						{
							width: progressAnim,
						},
					]}
				></Animated.View>
			</View>
		);
	};

	return (
		<View style={{ flex: 1 }}>
			{isLoaded ? (
				<AnimationLoader />
			) : (
				<SafeAreaView
					style={{
						flex: 1,
						backgroundColor: COLORS.primary,
					}}
				>
					<StatusBar
						barStyle="light-content"
						backgroundColor={COLORS.primary}
					/>
					{/* Navbar */}
					<Navbar navigation={navigation} />

					<View
						style={{
							flex: 1,
							paddingVertical: 40,
							paddingHorizontal: 16,
							backgroundColor: COLORS.primary,
							position: "relative",
						}}
					>
						{question.length !== 0 ? (
							<>
								{/* ProgressBar */}
								{renderProgressBar()}
								{/* Question */}
								<Questions
									question={question}
									currentQuestionIndex={currentQuestionIndex}
								/>

								{/* Options */}
								<Options
									question={question}
									currentQuestionIndex={currentQuestionIndex}
									currentOptionSelected={currentOptionSelected}
									setCurrentOptionSelected={setCurrentOptionSelected}
									setScore={setScore}
									score={score}
									setShowNextButton={setShowNextButton}
									setShowPrevButton={setShowPrevButton}
								/>

								{/* Button */}
							</>
						) : (
							<Text
								style={{
									justifyContent: "center",
									color: COLORS.white,
									textAlign: "center",
									fontSize: 34,
								}}
							>
								Coming Soon
							</Text>
						)}
						{/* Result Modal */}
						{showScoreModal ? (
							<ResultModal
								showDetailScoreModal={showDetailScoreModal}
								setShowDetailScoreModal={setShowDetailScoreModal}
								category={category}
								subCategoryPieChartData={subCategoryPieChartData}
								subCategoryAverage={subCategoryAverage}
								navigation={navigation}
							/>
						) : null}
					</View>
					{NavigationButtons()}
				</SafeAreaView>
			)}
		</View>
	);
};

export default Traits;
