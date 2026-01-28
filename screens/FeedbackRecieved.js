import { useContext } from "react";
import {
	View,
	FlatList,
	Text,
	SafeAreaView,
	StyleSheet,
	TouchableOpacity,
	StatusBar,
	Image,
} from "react-native";
import Navbar from "../components/NavBar";
import { COLORS, SIZES, icons } from "../constants";
import { Context } from "./../components/globalContext";
import { PageTitle } from "./../components/styles";
function FeedbackRecieved({ navigation }) {
	const globalContext = useContext(Context);
	const { questionnaireData } = globalContext;

	function renderNav() {
		return (
			<View
				style={{
					flexDirection: "row",
					// paddingTop: 30,
					justifyContent: "space-between",
					alignItems: "flex-end",
					paddingHorizontal: SIZES.padding,
					// backgroundColor: "#77eed8",
				}}
			>
				<TouchableOpacity
					style={{ justifyContent: "center", width: 50 }}
					onPress={() => navigation.goBack()}
				>
					<Image
						source={icons.back_arrow}
						style={{
							width: 30,
							height: 30,
							tintColor: COLORS.white,
						}}
					/>
				</TouchableOpacity>
				<TouchableOpacity
					style={{
						justifyContent: "center",
						alignItems: "flex-end",
						width: 50,
					}}
					onPress={() => navigation.navigate("Home")}
				>
					<Image
						source={icons.home}
						style={{
							width: 30,
							height: 30,
							tintColor: COLORS.white,
						}}
					/>
				</TouchableOpacity>
			</View>
		);
	}

	function CategoriesView(data) {
		let item = data.item;
		return (
			<View style={{ paddingVertical: "5%", alignItems: "center" }}>
				<TouchableOpacity
					onPress={() => {
						navigation.navigate("FeedbackResult", {
							CategoryData: item,
							// FeedbackData: FeedbackData,
						});
					}}
				>
					{item.is_active === true ? (
						<TouchableOpacity
							onPress={() => {
								navigation.navigate("FeedbackResult", {
									CategoryData: item,
								});
							}}
							style={styles.button}
						>
							<View
								style={{
									flexDirection: "row",
									justifyContent: "space-evenly",
								}}
							>
								<View style={{ paddingTop: 10, paddingLeft: 10 }}>
									<Image
										source={{ uri: `${item.category_pic}` }}
										style={{
											paddingBottom: 10,
											width: 110,
											height: 140,
											tintColor: COLORS.primary,
										}}
										resizeMode="contain"
									/>
								</View>
								<View>
									<Text style={styles.buttonText}>{item.title}</Text>
									<Text
										style={{
											paddingLeft: 10,
											fontSize: 13,
											width: 250,
											color: COLORS.darkgray,
										}}
									>
										{item.description}
									</Text>
								</View>
							</View>
						</TouchableOpacity>
					) : null}
				</TouchableOpacity>
			</View>
		);
	}
	return (
		<>
			<SafeAreaView
				style={{
					flex: 1,
					backgroundColor: COLORS.primary,
				}}
			>
				<Navbar navigation={navigation} />

				<View
					style={{
						flex: 1,
						backgroundColor: COLORS.primary,

						height: "100%",
						alignItems: "center",
					}}
				>
					<PageTitle welcome={true}>Feedback received</PageTitle>

					{/* Choose Survey Catagory */}
					<Text
						style={{
							fontSize: 28,
							textAlign: "center",
							margin: 10,
							color: COLORS.white,
						}}
					>
						Select category
					</Text>
					{/* Survey Catagories */}
					<View
						style={{
							flexDirection: "row",
							alignItems: "center",
						}}
					>
						<FlatList
							data={questionnaireData}
							keyExtractor={({ id }, index) => id}
							// refreshing={loading}
							// onRefresh={FeedbackRecievedData}
							renderItem={CategoriesView}
						/>
					</View>
				</View>
			</SafeAreaView>
		</>
	);
}
const styles = StyleSheet.create({
	rectangle: {
		width: 250,
		height: 80,
		backgroundColor: "#f29100",
		borderRadius: 30,
	},
	container: {
		width: 500,
		height: 200,
		paddingTop: 30,
		flexDirection: "row",
		flexWrap: "wrap",
	},
	box: {
		width: 380,
		height: 200,
		borderRadius: 50,
		// padding: 5,
	},
	image: {
		width: "100%",
		height: "100%",
	},
	inner: {
		flex: 1,
		backgroundColor: "rgba(242, 145, 0, 0.4)",
		alignItems: "center",
		justifyContent: "center",
	},
	body: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#2193b0",
	},
	button: {
		width: 360,
		height: 150,
		justifyContent: "center",
		borderRadius: 10,
		backgroundColor: COLORS.white,
	},
	buttonText: {
		fontSize: 28,
		textAlign: "center",
		margin: 10,
		color: COLORS.black,
	},
});
export default FeedbackRecieved;
