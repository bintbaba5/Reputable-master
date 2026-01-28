import React, { useRef, useContext, useState, useEffect } from "react";
import {
	StyleSheet,
	View,
	Text,
	Image,
	TouchableOpacity,
	FlatList,
	ScrollView,
	LogBox,
	Alert,
	ActivityIndicator,
	Modal,
	TouchableWithoutFeedback,
} from "react-native";
import { Context } from "../components/globalContext";

import { Svg } from "react-native-svg";

import { COLORS, FONTS, SIZES, icons, images } from "../constants";
// import { LinearGradient } from "expo-linear-gradient";
import moment from "moment";
import Navbar from "../components/NavBar";
import CircularProgressDetail from "../components/CircularProgress";

import CircularProgress from "react-native-circular-progress-indicator";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import CircularProcessResult from "../components/Feedback/CircularProcessResult";
const FeedbackGiven = ({ navigation, route }) => {
	// const { fullName, given } = route.params;
	const globalContext = useContext(Context);
	const { domain, userObj, questionnaireData } = globalContext;
	const [limit, setLimit] = useState(9);
	const [isloadMore, setISLoadMore] = useState(true);
	const [submissions, setSubmissions] = useState([]);
	const [modalVisible, setModalVisible] = useState(false);
	const [loading, setLoading] = useState(true);
	const [result, setResult] = useState();
	const [category, setCategory] = useState();
	const [receiverFullName, setReceiverFullName] = useState();
	const fullName = `${userObj.user.first_name} ${userObj.user.last_name}`;
	// console.log(limit);
	useEffect(() => {
		fetch(`${domain}/api/feedback_given/${userObj?.user?.id}`)
			.then((res) => {
				if (res.ok) {
					return res.json();
				}
			})
			.then((json) => {
				// console.log(
				// 	json.Others.sort((a, b) => b.created_at.localeCompare(a.created_at))
				// );
				setSubmissions(
					json.Others.sort((a, b) => b.created_at.localeCompare(a.created_at))
				);
				setLoading(false);
				// setData(json);
			})
			.catch((error) => alert(error));
		// .finally(setLoading(false));
	}, []);

	useEffect(() => {
		LogBox.ignoreLogs(["VirtualizedLists should never be nested"]);
	}, []);

	function renderHeader() {
		return (
			<View
				style={{
					paddingHorizontal: SIZES.padding,
					paddingVertical: SIZES.padding,
					// backgroundColor: "#77eed8",
				}}
			>
				<View>
					<Text style={{ color: COLORS.white, ...FONTS.h2 }}>
						Feedback's you have given
					</Text>
					<Text style={{ ...FONTS.h3, color: COLORS.gray }}>History</Text>
				</View>
			</View>
		);
	}

	function renderCircularProcess() {
		return (
			<View>
				<Modal
					animationType="fade"
					transparent={true}
					visible={modalVisible}
					onRequestClose={() => {
						setModalVisible(false);
					}}
					style={{ flex: 1 }}
				>
					<CircularProcessResult
						setModalVisible={setModalVisible}
						questionnaireData={questionnaireData}
						category={category}
						result={result}
						receiverFullName={receiverFullName}
					/>
				</Modal>
			</View>
		);
	}

	function renderScore(category, score, firstName, lastName) {
		let scoreArray = score.split(", ");
		let array = scoreArray[0].split(",");
		setCategory(parseInt(category - 1));
		setResult(array);
		setModalVisible(true);
		setReceiverFullName(`${firstName} ${lastName}`);
	}

	function renderCatagory(catagoryId) {
		let Catagory = questionnaireData.filter((a) => a.id == catagoryId);
		return Catagory[0].title;
	}

	function renderDate(datetime) {
		const m1 = moment(new Date(datetime));
		return m1.format("MMMM DD-YYYY HH:mm");
	}

	const loadMore = () => {
		{
			isloadMore ? setLimit(submissions.length) : setLimit(9);
		}

		// setData(data.slice(0, limit));
		{
			isloadMore ? setISLoadMore(false) : setISLoadMore(true);
		}
		renderGiven();
	};

	function renderLoadMore() {
		return (
			<TouchableOpacity
				onPress={() => loadMore()}
				style={{
					marginTop: 15,
					width: "100%",
					backgroundColor: COLORS.lightGray,
					padding: 15,
					borderRadius: 5,
					alignItems: "center",
				}}
			>
				<Text
					style={{ fontSize: 20, color: COLORS.black, textAlign: "center" }}
				>
					{isloadMore ? "Load More" : "Load less"}
				</Text>
			</TouchableOpacity>
		);
	}

	const ItemView = ({ item }) => {
		// console.log("from item" + item);
		return (
			<View style={{ flex: 1 }}>
				<TouchableOpacity
					style={{
						flexDirection: "row",
						alignItems: "center",
						paddingVertical: SIZES.base,
					}}
					onPress={() =>
						renderScore(
							item.Catagory.toString(),
							item.score,
							item?.feedbackReciever?.first_name,
							item?.feedbackReciever?.last_name
						)
					}
				>
					<Image
						source={icons.calendar}
						style={{
							width: 30,
							height: 30,
							tintColor: COLORS.white,
						}}
					/>

					<View style={{ flex: 1, marginLeft: SIZES.radius }}>
						<Text style={{ ...FONTS.h3, color: COLORS.white }}>
							{item?.feedbackReciever?.first_name}{" "}
							{item?.feedbackReciever?.last_name}
						</Text>
						<Text style={{ color: COLORS.white, ...FONTS.body4 }}>
							{renderDate(item.created_at)}
						</Text>
					</View>

					<View
						style={{
							flexDirection: "row",
							height: "90%",
							alignItems: "center",
						}}
					>
						<Text style={{ ...FONTS.h3, color: COLORS.white, right: 5 }}>
							{renderCatagory(item.Catagory)}
							{/* {item.currency} */}
						</Text>
					</View>
				</TouchableOpacity>
			</View>
		);
	};

	function renderGiven() {
		return (
			<>
				{submissions ? (
					<FlatList
						data={submissions?.slice(0, limit)}
						keyExtractor={({ id }, index) => id}
						renderItem={ItemView}
					/>
				) : (
					<Text>Sorry! There is No data</Text>
				)}
			</>
		);
	}

	if (loading) {
		return (
			<View style={{ flex: 1, backgroundColor: "#197f7f" }}>
				{/* Nav bar section */}
				<Navbar navigation={navigation} />

				{/* Header section */}
				{renderHeader()}

				<ActivityIndicator
					size="large"
					loading={loading}
					color={COLORS.white}
				/>
			</View>
		);
	}

	return (
		<View style={{ flex: 1, backgroundColor: "#197f7f", paddingTop: 20 }}>
			{/* Nav bar section */}
			<Navbar navigation={navigation} />
			{renderCircularProcess()}

			{/* Header section */}
			{renderHeader()}

			{/* render Data */}
			{renderGiven()}

			{/* render Load more Button */}
			{renderLoadMore()}
		</View>
	);
};

export default FeedbackGiven;

const styles = StyleSheet.create({});
