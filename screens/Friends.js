import {
	SafeAreaView,
	StyleSheet,
	Text,
	View,
	TouchableOpacity,
	Image,
	ActivityIndicator,
	StatusBar,
} from "react-native";
import React, { useState, useEffect, useContext } from "react";
import FriendsListScreen from "../components/Friends/FriendList";
import FriendRequest from "../components/Friends/FriendRequests";
import SearchFriends from "../components/Friends/SearchFriends";
import { Context } from "./../components/globalContext";
import { COLORS, SIZES, icons } from "../constants";
const Friends = ({ navigation }) => {
	const globalContext = useContext(Context);
	const { domain, userObj, users } = globalContext;
	const [viewMode, setViewMode] = useState("friends");
	// ${userObj?.user?.id}
	useEffect(() => {
		setViewMode("friends");
	}, []);

	function renderCategoryHeaderSection() {
		return (
			<View
				style={{
					flexDirection: "row",
					paddingBottom: SIZES.padding,
					justifyContent: "space-between",
					alignItems: "center",
					paddingRight: 10,
				}}
			>
				<TouchableOpacity
					style={{
						alignItems: "center",
						justifyContent: "center",
						backgroundColor: viewMode == "friends" ? COLORS.background : null,
						height: 50,
						width: 100,
						borderRadius: 5,
						marginLeft: SIZES.base,
					}}
					onPress={() => setViewMode("friends")}
				>
					<View style={{ flexDirection: "row" }}>
						<Image
							source={icons.group}
							resizeMode="contain"
							style={{
								width: 20,
								height: 20,
								tintColor: viewMode == "friends" ? COLORS.black : COLORS.white,
							}}
						/>
						<Text
							style={{
								fontSize: 16,
								fontWeight: "bold",
								color: viewMode == "friends" ? COLORS.black : COLORS.white,
							}}
						>
							{" "}
							Friends
						</Text>
					</View>
				</TouchableOpacity>

				<TouchableOpacity
					style={{
						alignItems: "center",
						justifyContent: "center",
						backgroundColor:
							viewMode == "friendRequests" ? COLORS.background : null,
						height: 50,
						width: 160,
						borderRadius: 5,
					}}
					onPress={() => setViewMode("friendRequests")}
				>
					<View style={{ flexDirection: "row" }}>
						<Image
							source={icons.person}
							resizeMode="contain"
							style={{
								width: 20,
								height: 20,
								tintColor:
									viewMode == "friendRequests" ? COLORS.black : COLORS.white,
							}}
						/>
						<Text
							style={{
								fontSize: 16,
								fontWeight: "bold",
								color:
									viewMode == "friendRequests" ? COLORS.black : COLORS.white,
							}}
						>
							{" "}
							Friend Requests
						</Text>
					</View>
				</TouchableOpacity>

				<TouchableOpacity
					style={{
						alignItems: "center",
						justifyContent: "center",
						backgroundColor:
							viewMode == "findFriends" ? COLORS.background : null,
						height: 50,
						width: 130,
						borderRadius: 5,
						marginLeft: SIZES.base,
					}}
					onPress={() => setViewMode("findFriends")}
				>
					<View style={{ flexDirection: "row" }}>
						<Image
							source={icons.findFriends}
							resizeMode="contain"
							style={{
								width: 25,
								height: 25,
								tintColor:
									viewMode == "findFriends" ? COLORS.black : COLORS.white,
							}}
						/>
						<Text
							style={{
								fontSize: 16,
								fontWeight: "bold",
								color: viewMode == "findFriends" ? COLORS.black : COLORS.white,
							}}
						>
							{" "}
							Find Friends
						</Text>
					</View>
				</TouchableOpacity>
			</View>
		);
	}

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: COLORS.primary }}>
			<StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
			<View
				style={{ flex: 1, backgroundColor: COLORS.primary, paddingTop: 30 }}
			>
				{renderCategoryHeaderSection()}

				<>
					{viewMode == "friends" && (
						<>
							<FriendsListScreen navigation={navigation} />
						</>
					)}
					{viewMode == "friendRequests" && (
						<>
							<FriendRequest navigation={navigation} />
						</>
					)}
					{viewMode == "findFriends" && (
						<>
							<SearchFriends navigation={navigation} />
						</>
					)}
				</>
			</View>
		</SafeAreaView>
	);
};

export default Friends;

const styles = StyleSheet.create({});
