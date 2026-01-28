import {
	StyleSheet,
	Text,
	View,
	TextInput,
	FlatList,
	TouchableOpacity,
	Image,
	StatusBar,
} from "react-native";
import React, { useState, useEffect, useContext } from "react";
import { Context } from "../globalContext";
import { COLORS, SIZES } from "../../constants";
import { Avatar } from "react-native-paper";

const SearchFriends = ({ navigation }) => {
	const globalContext = useContext(Context);
	const { domain, userObj } = globalContext;
	const [filteredusers, setFilteredUsers] = useState([]);
	const [search, setSearch] = useState("");
	const [loading, setLoading] = useState(true);

	const ItemView = ({ item }) => {
		return (
			<View>
				<TouchableOpacity
					onPress={() => {
						navigation.navigate("FriendsProfile", {
							FriendsData: item,
						});
					}}
				>
					<View
						style={{
							backgroundColor: COLORS.white,
							padding: 15,
							borderRadius: 10,
							flexDirection: "row",
							alignItems: "center",
							justifyContent: "space-between",
							marginBottom: 10,
						}}
					>
						<View
							style={{
								flexDirection: "row",
								alignItems: "center",
								flexWrap: "wrap",
							}}
						>
							<Image
								source={
									item?.profile_pic
										? { uri: `${item?.profile_pic}` }
										: require("./../../assets/profile-pic2.jpeg")
								}
								style={{
									width: 60,
									height: 60,
									borderRadius: 60 / 2,
								}}
							/>
							<Text
								style={{
									maxWidth: "80%",
									color: COLORS.black,
									fontSize: SIZES.h3,
								}}
							>
								{"  "}
								{item?.user?.first_name} {item?.user?.last_name}
							</Text>
						</View>
					</View>
				</TouchableOpacity>
			</View>
		);
	};

	const searchFilter = (text) => {
		if (text) {
			setLoading(true);
			let body = JSON.stringify({
				search_for: text,
			});
			fetch(`${domain}/api/search/${userObj?.detail?.id}/`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: body,
			})
				.then((res) => {
					if (res.ok) {
						return res.json();
					} else {
						console.log("error");
					}
				})
				.then((json) => {
					setFilteredUsers(json);
					setLoading(false);
				})
				.catch((error) => {
					console.log(error);
				});

			setSearch(text);
		} else {
			// setFilteredUsers(findFriends);
			setSearch(text);
		}
	};

	function renderSearch() {
		return (
			<TextInput
				style={styles.textInputStyle}
				value={search}
				placeholder="Search Here"
				underlineColorAndroid="transparent"
				onChangeText={(text) => searchFilter(text)}
				refreshing={loading}
			/>
		);
	}
	const ItemSeparatorView = () => {
		return (
			<View
				style={{ height: 0.5, width: "100%", backgroundColor: "#c8c8c8" }}
			></View>
		);
	};

	function renderFindFriendsList() {
		return (
			<View>
				{renderSearch()}
				<FlatList
					data={filteredusers}
					keyExtractor={({ id }, index) => id}
					contentContainerStyle={{ padding: 10 }}
					ItemSeparatorComponent={ItemSeparatorView}
					renderItem={ItemView}
				/>
			</View>
		);
	}
	return <View style={{ height: "82%" }}>{renderFindFriendsList()}</View>;
};

export default SearchFriends;

const styles = StyleSheet.create({
	textInputStyle: {
		height: 50,
		borderWidth: 1,
		paddingLeft: 20,
		margin: 5,
		borderColor: "#009688",
		backgroundColor: "white",
	},
});
