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
	Modal,
} from "react-native";
import { Context } from "../globalContext";
import { COLORS, FONTS, SIZES, icons, images } from "../../constants";
import moment from "moment";
import Navbar from "../NavBar";
import CircularProcessResult from "./CircularProcessResult";
const FeedbackLogs = ({ navigation, route }) => {
	const { logs, type } = route.params;
	const globalContext = useContext(Context);
	const { domain, userObj, questionnaireData, users } = globalContext;
	const [limit, setLimit] = useState(9);
	const [isloadMore, setISLoadMore] = useState(true);
	const [submissions, setSubmissions] = useState([]);
	const [modalVisible, setModalVisible] = useState(false);
	const [result, setResult] = useState();
	const [category, setCategory] = useState();
	const [receiverFullName, setReceiverFullName] = useState();
	const fullName = `${userObj?.user?.first_name} ${userObj?.user?.last_name}`;
	// console.log(logs);
	useEffect(() => {
		setSubmissions(logs.reverse());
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
						{type} Feedback's
					</Text>
					<Text style={{ ...FONTS.h3, color: COLORS.gray }}>History</Text>
				</View>
			</View>
		);
	}

	function renderUser(userId) {
		let user = users.filter((a) => a.id == userId);
		return `${user[0].first_name} ${user[0].last_name}`;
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

	function renderScore(item) {
		let scoreArray = item.score.split(", ");
		let array = scoreArray[0].split(",");
		setCategory(parseInt(item?.Catagory - 1));
		setResult(array);
		setModalVisible(type == "Others" ? false : true);

		setReceiverFullName(`${item?.feedbackGiver}`);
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
			<View>
				<TouchableOpacity
					style={{
						flexDirection: "row",
						alignItems: "center",
						paddingVertical: SIZES.base,
					}}
					onPress={() => renderScore(item)}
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
							{item.feedbackGiver}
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
		let datum = submissions.slice(0, limit);
		// console.log("from renderGiven submission" + submissions);
		// setData(datum);
		return (
			<>
				{/* // <ScrollView> */}
				{submissions ? (
					<FlatList
						data={datum}
						keyExtractor={({ id }, index) => id}
						renderItem={ItemView}
					/>
				) : (
					<Text>Sorry! There is No data</Text>
				)}
				{/* // </ScrollView> */}
			</>
		);
	}

	return (
		<View style={{ flex: 1, backgroundColor: "#197f7f" }}>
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

export default FeedbackLogs;

const styles = StyleSheet.create({});
