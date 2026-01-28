import * as React from "react";
import { StatusBar } from "expo-status-bar";
import { useEffect, useContext } from "react";
import {
	View,
	FlatList,
	StyleSheet,
	Text,
	TouchableOpacity,
	Image,
	LogBox,
	SafeAreaView,
} from "react-native";
import { Context } from "./../components/globalContext";
import { COLORS, SIZES, icons } from "../constants";
import { SharedElement } from "react-navigation-shared-element";
import Sentry from "../utils/Sentry";
function HomeScreen({ navigation }) {
	const globalContext = useContext(Context);
	const { userObj, questionnaireData } = globalContext;
	useEffect(() => {
		const setUserContext = () => {
			// user inforamtion
			const user = {
				id: userObj?.user?.id,
				email: userObj?.user?.email,
				username: userObj?.user?.email,
			};
			{
				userObj?.user?.id ? Sentry.Native.setUser(user) : null;
			}
		};
		setUserContext();
	}, []);

	function CategoriesView(data) {
		let item = data.item;
		return (
			<View style={{ paddingVertical: "5%", alignItems: "center" }}>
				{item.is_active === true ? (
					<TouchableOpacity
						onPress={() => {
							navigation.navigate("Detail", {
								item: item,
								introQuestion: questionnaireData[0].questions.length,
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
							<View>
								<Text
									style={{
										fontSize: 38,
										textAlign: "center",
										margin: 10,
										color: COLORS.primary,
										fontWeight: "bold",
									}}
								>
									{item.title}
								</Text>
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
								<View
									style={{
										flexDirection: "row",
										justifyContent: "space-between",
										paddingTop: 10,
										width: 240,
									}}
								>
									<Text
										style={{
											paddingLeft: 10,
											fontSize: 13,
											color: COLORS.gray,
										}}
									>
										{item?.subcategory.length} Subcategories
									</Text>
									<Text
										style={{
											paddingLeft: 10,
											fontSize: 13,
											color: COLORS.gray,
										}}
									>
										{item?.questions.length} Questions
									</Text>
								</View>
							</View>
							<View style={{ paddingTop: 10, paddingRight: 10 }}>
								<SharedElement id={item.id}>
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
								</SharedElement>
							</View>
						</View>
					</TouchableOpacity>
				) : null}
			</View>
		);
	}
	useEffect(() => {
		LogBox.ignoreLogs([
			"Can't perform a React state update on an unmounted component",
		]);
	}, []);

	return (
		// Welcome Page After User Logged In
		<SafeAreaView
			style={{
				flex: 1,
				backgroundColor: COLORS.primary,
			}}
		>
			<StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

			<View
				style={{
					flex: 1,
					backgroundColor: COLORS.primary,
					paddingTop: 30,
					alignItems: "center",
				}}
			>
				{/* Show Welcome Text */}

				<Text
					style={{
						fontSize: 30,
						textAlign: "center",
						fontWeight: "bold",
						color: COLORS.white,
						padding: 10,
					}}
				>
					Welcome {userObj?.user?.first_name}
				</Text>

				{/* Choose Traits Catagory */}
				<Text
					style={{
						fontSize: 20,
						textAlign: "center",
						margin: 10,
						color: COLORS.white,
					}}
				>
					Select Category
				</Text>
				{/* Survey Catagories */}
				<FlatList
					showsVerticalScrollIndicator={false}
					data={questionnaireData}
					keyExtractor={({ id }, index) => id}
					renderItem={CategoriesView}
					// ListFooterComponent={
					// 	<View style={styles.summaryContainer}>
					// 		<Text style={styles.summaryTitle}>
					// 			Personality Traits Summary
					// 		</Text>
					// 		<Text style={styles.summaryText}>
					// 			Personality traits are enduring patterns of thoughts, feelings,
					// 			and behaviors that distinguish individuals. The Big Five model
					// 			(extraversion, agreeableness, conscientiousness, neuroticism,
					// 			and openness) is widely used. Traits are influenced by genetics
					// 			and environment, relatively stable but can change, and impact
					// 			relationships and well-being. Self-awareness fosters personal
					// 			growth.
					// 		</Text>
					// 		<Text style={styles.summaryTitle}>
					// 			Professional Traits Summary
					// 		</Text>
					// 		<Text style={styles.summaryText}>
					// 			Professional traits are qualities that contribute to success in
					// 			the workplace. They include skills, behaviors, and attitudes
					// 			that enhance job performance and career advancement. Examples of
					// 			professional traits include strong communication skills,
					// 			adaptability, problem-solving abilities, teamwork, time
					// 			management, and a strong work ethic. These traits are highly
					// 			valued by employers and can greatly influence an individual's
					// 			professional growth and opportunities.
					// 		</Text>
					// 	</View>
					// }
				/>
			</View>
		</SafeAreaView>
	);
}
const styles = StyleSheet.create({
	button: {
		width: 360,
		height: 170,
		justifyContent: "center",
		borderRadius: 10,
		backgroundColor: COLORS.white,
	},
	buttonText: {
		fontSize: 38,
		textAlign: "center",
		margin: 10,
		color: COLORS.black,
		fontWeight: "bold",
	},
	background: {
		position: "absolute",
		left: 0,
		right: 0,
		top: 0,
		height: "110%",
	},
	summaryContainer: { marginTop: SIZES.padding },
	summaryTitle: {
		fontSize: SIZES.h3,
		fontWeight: "bold",
		color: COLORS.white,
		marginBottom: SIZES.base,
	},
	summaryText: {
		fontSize: SIZES.body4,
		color: COLORS.white,
		marginBottom: SIZES.padding,
	},
});
export default HomeScreen;
