import React, {
	useRef,
	useContext,
	useState,
	useEffect,
	useCallback,
} from "react";
import {
	StyleSheet,
	ScrollView,
	View,
	Text,
	Image,
	TouchableOpacity,
	SafeAreaView,
	ActivityIndicator,
	Platform,
	Share,
} from "react-native";
import { Context } from "../globalContext";
// import Share from "react-native-share";
import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";
import { COLORS, FONTS, SIZES, icons, images } from "../../constants";
import { printToFileAsync } from "expo-print";
import { PiechartResult, DifferentialResult } from ".";
import AnimationLoader from "../AnimationLoader";
import ViewShot, { captureRef } from "react-native-view-shot";
import Navbar from "../NavBar";
import GeneratedHtmlResult from "./GeneratedHtmlResult";
import Sentry from "../../utils/Sentry";
// import ImgToBase64 from "react-native-image-base64";
// import Share from "react-native-share";

const FeedbackResult = ({ navigation, route }) => {
	const { CategoryData } = route.params;
	const globalContext = useContext(Context);
	const { domain, userObj } = globalContext;
	const subCategory = CategoryData.subcategory;
	const [FeedbackData, setFeedbackData] = useState();
	const [viewMode, setViewMode] = useState("self");
	const [loading, setLoading] = useState(true);
	const [isSharing, setIsSharing] = useState(false);
	const [imagePath, setImagepath] = useState();
	const allref = useRef();
	const differentialRef = useRef();
	const fullName = `${userObj?.user?.first_name} ${userObj?.user?.last_name}`;

	useEffect(() => {
		fetch(
			`${domain}/api/feedback_received_category/${userObj?.user?.id}/${CategoryData.id}`,
			{
				method: "GET",
			}
		)
			.then((res) => {
				if (res.ok) {
					return res.json();
				} else {
					throw res.json();
				}
			})
			.then((json) => {
				console.log("Feedback Fetched");
				setFeedbackData(json);
				setLoading(false);
			})
			.catch((error) => {
				console.log(error);
			});
	}, []);

	const shareResultImage = useCallback(async () => {
		setIsSharing(true);
		await differentialRef.current.capture().then(async (uri) => {
			console.log(uri);
			// Convert to base64
			//   const base64 = await FileSystem.readAsStringAsync(uri, {
			//     encoding: "base64",
			//   });
			setImagepath(uri);
			const Html = await GeneratedHtmlResult(fullName, uri);
			await generatePdf(Html, uri);
		});
	}, []);

	const generatePdf = async (Html, uri) => {
		const file = await printToFileAsync({
			html: Html,
			base64: true,
		});
		console.log(file.uri);

		setIsSharing(false);
		{
			Platform.OS === "ios"
				? Share.share({
						message: `Reputable summary result of ${fullName} `,
						title: "Reputable Summary Result",
						url: file.uri,
				  })
				: null;
		}
		{
			Platform.OS === "android" ? Sharing.shareAsync(imagePath) : null;
		}
		Sentry.Native.captureMessage(`Reputable summary result generated`, "info");
	};

	function renderHeader() {
		return (
			<View
				style={{
					paddingHorizontal: SIZES.padding,
					paddingVertical: 10,
					// backgroundColor: "#77eed8",
				}}
			>
				<View>
					<Text style={{ color: COLORS.white, ...FONTS.h2 }}>
						{CategoryData?.title} Feedback
					</Text>
					<Text style={{ ...FONTS.h3, color: COLORS.gray }}>Summary</Text>
				</View>
			</View>
		);
	}

	function renderCategoryHeaderSection() {
		return (
			<View
				style={{
					flexDirection: "row",
					padding: SIZES.padding,
					justifyContent: "space-between",
					alignItems: "center",
				}}
			>
				{/* Title */}
				<View>
					<Text style={{ color: COLORS.white, ...FONTS.h3 }}>CATEGORIES</Text>
					<Text style={{ color: COLORS.gray, ...FONTS.body4 }}>
						{FeedbackData?.Personal?.FeedbackCount +
							FeedbackData?.Others?.FeedbackCount}{" "}
						Feedback Total
					</Text>
				</View>

				{/* Button */}
				<View style={{ flexDirection: "row" }}>
					<TouchableOpacity
						style={{
							alignItems: "center",
							justifyContent: "center",
							backgroundColor: viewMode == "self" ? COLORS.secondary : null,
							height: 50,
							width: 50,
							borderRadius: 25,
						}}
						onPress={() => setViewMode("self")}
					>
						<Image
							source={icons.person}
							resizeMode="contain"
							style={{
								width: 20,
								height: 20,
								tintColor: viewMode == "self" ? COLORS.white : COLORS.gray,
							}}
						/>
					</TouchableOpacity>

					<TouchableOpacity
						style={{
							alignItems: "center",
							justifyContent: "center",
							backgroundColor: viewMode == "others" ? COLORS.secondary : null,
							height: 50,
							width: 50,
							borderRadius: 25,
							marginLeft: SIZES.base,
						}}
						onPress={() => setViewMode("others")}
					>
						<Image
							source={icons.group}
							resizeMode="contain"
							style={{
								width: 20,
								height: 20,
								tintColor: viewMode == "others" ? COLORS.white : COLORS.gray,
							}}
						/>
					</TouchableOpacity>

					<TouchableOpacity
						style={{
							alignItems: "center",
							justifyContent: "center",
							backgroundColor:
								viewMode == "differential" ? COLORS.secondary : null,
							height: 50,
							width: 50,
							borderRadius: 25,
							marginLeft: SIZES.base,
						}}
						onPress={() => setViewMode("differential")}
					>
						<Image
							source={icons.chart}
							resizeMode="contain"
							style={{
								width: 20,
								height: 20,
								tintColor:
									viewMode == "differential" ? COLORS.white : COLORS.gray,
							}}
						/>
					</TouchableOpacity>

					<TouchableOpacity
						style={{
							alignItems: "center",
							justifyContent: "center",
							backgroundColor: viewMode == "share" ? COLORS.secondary : null,
							height: 50,
							width: 50,
							borderRadius: 25,
							marginLeft: SIZES.base,
						}}
						onPress={() => setViewMode("share")}
					>
						<Image
							source={{
								uri: "https://uxwing.com/wp-content/themes/uxwing/download/web-app-development/export-share-icon.png",
							}}
							resizeMode="contain"
							style={{
								width: 20,
								height: 20,
								tintColor: viewMode == "share" ? COLORS.white : COLORS.gray,
							}}
						/>
					</TouchableOpacity>
				</View>
			</View>
		);
	}

	function shareBotton() {
		return (
			<View
				style={{
					width: "100%",
					// width: MobileWidth - 10,
					paddingTop: 30,
					paddingHorizontal: 10,
					opacity: 0.9,
				}}
			>
				<TouchableOpacity
					style={{
						elevation: 8,
						backgroundColor: COLORS.black,
						borderRadius: 10,
						paddingVertical: 10,
						paddingHorizontal: 12,
					}}
					onPress={() => shareResultImage(differentialRef)}
				>
					{!isSharing ? (
						<View
							style={{
								flexDirection: "row",
								justifyContent: "center",
								alignItems: "center",
							}}
						>
							<Text
								style={{
									fontSize: 18,
									color: "#fff",
									fontWeight: "bold",
									alignSelf: "center",
									textTransform: "uppercase",
									paddingHorizontal: 20,
								}}
							>
								Share
							</Text>
							<Image
								source={{
									uri: "https://uxwing.com/wp-content/themes/uxwing/download/web-app-development/export-share-icon.png",
								}}
								style={{ height: 30, width: 30, tintColor: COLORS.white }}
								resizeMode="contain"
							/>
						</View>
					) : (
						<ActivityIndicator
							//visibility of Overlay Loading Spinner
							visible={isSharing}
							size="large"
							color={COLORS.white}
							//Text with the Spinner
							textContent={"Sharing..."}
							//Text style of the Spinner Text
							textStyle={{ color: COLORS.white }}
						/>
					)}
				</TouchableOpacity>
			</View>
		);
	}

	return (
		<>
			{loading ? (
				<AnimationLoader />
			) : (
				<SafeAreaView
					style={{
						flex: 1,
						backgroundColor: COLORS.primary,
					}}
				>
					<View style={{ height: 800 }}>
						{/* Nav bar section */}
						<Navbar navigation={navigation} />

						{/* Header section */}
						{renderHeader()}

						{/* Category Header Section */}
						{renderCategoryHeaderSection()}

						<ScrollView
							contentContainerStyle={{ paddingBottom: 50 }}
							// showsVerticalScrollIndicator={false}
						>
							{viewMode == "others" && (
								<>
									<PiechartResult
										subCategory={subCategory}
										FeedbackData={FeedbackData?.Others}
										Feedback={"Others"}
										navigation={navigation}
									/>
									{/* <View>{OthersResult()}</View> */}
								</>
							)}
							{viewMode == "self" && (
								<>
									<PiechartResult
										subCategory={subCategory}
										FeedbackData={FeedbackData?.Personal}
										Feedback={"Self"}
										navigation={navigation}
									/>
									{/* <View>{personalResult()}</View> */}
								</>
							)}
							{viewMode == "differential" && (
								<>
									<View>
										<DifferentialResult
											subCategory={subCategory}
											FeedbackData={FeedbackData}
											setViewMode={setViewMode}
										/>
									</View>
								</>
							)}
							{viewMode == "share" && (
								<>
									<ViewShot
										ref={differentialRef}
										options={{
											fileName: "diferetial Feedback",
											format: "png",
											// quality: 0.9,
										}}
										style={{ backgroundColor: COLORS.primary }}
									>
										<Text
											style={{
												color: COLORS.white,
												fontSize: 20,
												fontWeight: "800",
												textAlign: "center",
												paddingBottom: 20,
											}}
										>
											{fullName} {CategoryData?.title} Assessment
										</Text>

										<PiechartResult
											subCategory={subCategory}
											FeedbackData={FeedbackData?.Personal}
											Feedback={"Self"}
											navigation={navigation}
											pressableEnabled={false}
										/>

										<PiechartResult
											subCategory={subCategory}
											FeedbackData={FeedbackData?.Others}
											Feedback={"Others"}
											navigation={navigation}
											pressableEnabled={false}
										/>

										<DifferentialResult
											subCategory={subCategory}
											FeedbackData={FeedbackData}
											setViewMode={setViewMode}
										/>
									</ViewShot>

									{shareBotton()}
								</>
							)}
						</ScrollView>
						{/* {viewMode == "share" ? shareImageBotton() : null} */}
					</View>
				</SafeAreaView>
			)}
		</>
	);
};

export default FeedbackResult;

const styles = StyleSheet.create({});
