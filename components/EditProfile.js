import react, { useState, useEffect, useContext } from "react";
import { StatusBar } from "expo-status-bar";
import {
	View,
	TouchableOpacity,
	StyleSheet,
	Image,
	Text,
	TextInput,
	ActivityIndicator,
	SafeAreaView,
} from "react-native";
import { Formik } from "formik";
import { Octicons, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import {
	PageTitle,
	StyledFormArea,
	LeftIcon,
	RightIcon,
	StyledInputLabel,
	StyledTextInput,
	colors,
	MsgBox,
	Line,
} from "./../components/styles";

// Datetimepicker
// import DateTimePicker from "@react-native-community/datetimepicker";
// new date picker library
// import DatePicker from "react-native-date-picker";
import DateTimePickerModal from "react-native-modal-datetime-picker";
// Keyboard avoiding View
import KeyboardAvoidWrapper from "../components/KeyboardAvoidingWrapper";

// Colors
const { brand, darklight, primary } = colors;

import { Context } from "./../components/globalContext";
import { COLORS, SIZES, icons } from "../constants";
import AsyncStorage from "@react-native-async-storage/async-storage";
// import DeviceNumber from "react-native-device-number";
import * as ImagePicker from "expo-image-picker";
import ActionSheet, {
	SheetProvider,
	registerSheet,
	SheetManager,
	SheetProps,
} from "react-native-actions-sheet";
import { Alert } from "react-native";
import Navbar from "./NavBar";
import Sentry from "../utils/Sentry";
import { ToasterContainer } from "../utils/ToastBoard";
import { Toaster } from "react-native-toastboard";

const EditProfile = ({ navigation }) => {
	const globalContext = useContext(Context);
	const { domain, userObj, setUserObj, setIsLoggedIn } = globalContext;
	const [show, setShow] = useState(false);
	const [date, setDate] = useState(new Date(2000, 0, 1));
	const [username, setUsername] = useState(userObj?.user?.username);
	const [firstName, setFirstName] = useState(userObj?.user?.first_name);
	const [lastName, setLastName] = useState(userObj?.user?.last_name);
	const [gender, setGender] = useState(userObj?.detail?.gender);
	const [error, setError] = useState("");
	const [birthday, setBirthday] = useState(userObj?.detail?.birthday);
	// Actual date of birth to be sent
	const [dob, setDob] = useState();
	const [image, setImage] = useState(null);
	const [Type, setType] = useState("");
	const [phoneNo, setPhoneNo] = useState("");
	const [isUpdatePressed, setIsUpdatePressed] = useState(false);

	useEffect(() => {
		{
			userObj.detail?.birthday
				? setDate(
						new Date(
							userObj?.detail?.birthday.slice(0, 4),
							userObj?.detail?.birthday.slice(5, 7) - 1,
							userObj?.detail?.birthday.slice(8, 10)
						)
				  )
				: null;
		}
		// DeviceNumber?.get().then((res) => {
		// 	setPhoneNo(res);
		// });
		registerSheet("gender-sheet", GenderOptions);
	}, []);

	const onChange = (selectedDate) => {
		const currentDate = selectedDate || date;
		setShow(false);
		setDate(currentDate);
		setDob(currentDate);
		setBirthday(
			currentDate.getFullYear() +
				"-" +
				(currentDate.getMonth() + 1) +
				"-" +
				currentDate.getDate()
		);
	};

	const showDatePicker = () => {
		setShow(true);
	};
	const pickImage = async () => {
		// No permissions request is necessary for launching the image library
		let result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ImagePicker.MediaTypeOptions.All,
			allowsEditing: true,
			// aspect: [4, 3],
			quality: 1,
		});

		if (!result.canceled) {
			setType(
				result.assets[0].uri.substring(
					result.assets[0].uri.lastIndexOf(".") + 1
				)
			);
			setImage(result);
		}
	};

	let genderOptions = [
		"Male",
		"Female",
		"Others",
		"Prefer not to say",
		"Cancel",
	];

	const handleGender = (id, gender) => {
		SheetManager.hide(id);
		{
			gender !== "Cancel" ? setGender(gender) : setGender("");
		}
	};

	function GenderOptions(props) {
		console.log("opening sheet");
		return (
			<ActionSheet
				id={props.sheetId}
				statusBarTranslucent={false}
				drawUnderStatusBar={false}
				gestureEnabled={true}
				containerStyle={{
					paddingHorizontal: 12,
				}}
				springOffset={50}
				defaultOverlayOpacity={0.3}
			>
				<View style={{ backgroundColor: COLORS.lightGray }}>
					<Text
						style={{
							marginBottom: 10,
							color: "black",
							fontSize: 18,
							textAlign: "center",
						}}
					>
						Please choose your gender
					</Text>
					{genderOptions.map((item, key) => (
						<View key={key}>
							<TouchableOpacity
								onPress={() => {
									handleGender(props.sheetId, item);
								}}
								style={{
									width: "100%",
									backgroundColor: COLORS.white,
									justifyContent: "center",
									alignItems: "center",
									height: 50,
								}}
							>
								{key == 4 ? (
									<Text style={{ fontSize: 18, color: COLORS.error }}>
										{item}
									</Text>
								) : (
									<Text style={{ fontSize: 18 }}>{item}</Text>
								)}
							</TouchableOpacity>
							<View
								style={{
									height: 20,
								}}
							/>
						</View>
					))}
				</View>
			</ActionSheet>
		);
	}

	function maximumYear() {
		const date = new Date();
		date.setFullYear(date.getFullYear() - 6);
		return date.toISOString().split("T")[0];
	}

	function handleDelete() {
		fetch(`${domain}/api/delete_account/${userObj?.user?.id}/`, {
			method: "DELETE",
			headers: {
				Accept: "application/json",
				"Content-Type": "multipart/form-data",
			},
		})
			.then((res) => {
				if (res.ok) {
					return res.json();
				} else {
					setError("Error Delete");
					// throw res.json();
				}
			})
			.then(async (json) => {
				await AsyncStorage.setItem("userObj", "");
				await AsyncStorage.setItem("isLoggedIn", "false");
				setUserObj("");
				setIsLoggedIn(false);
				await AsyncStorage.removeItem("userInfo");
				Sentry.Native.captureMessage(
					`Delete Account Id : ${userObj?.user?.id}, email : ${userObj?.user?.email}`,
					"info"
				);
			})
			.catch((error) => {
				console.log(error), Sentry.Native.captureException(error);
			});
	}

	async function handleUpdate() {
		setIsUpdatePressed(true);
		const body = new FormData();
		body.append("username", username);
		body.append("first_name", firstName);
		body.append("last_name", lastName);
		body.append("gender", gender);
		body.append("phone_number", phoneNo);
		body.append("birthday", birthday);
		{
			image
				? body.append("profile_pic", {
						uri: image.assets[0].uri,
						type: `image/${Type}`,
						name: `${userObj?.user?.first_name}${userObj?.user?.id}.${Type}`,
				  })
				: null;
		}

		{
			username === ""
				? alert("Username required")
				: firstName === ""
				? alert("First Name required")
				: lastName === ""
				? alert("Last Name required")
				: await fetch(`${domain}/api/update_profile/${userObj?.user?.id}/`, {
						method: "PUT",
						headers: {
							Accept: "application/json",
							"Content-Type": "multipart/form-data",
						},
						body: body,
				  })
						.then((res) => {
							if (res.ok) {
								return res.json();
							} else {
								console.log(res.status);
								// throw res.json();
							}
						})
						.then((json) => {
							setIsUpdatePressed(false);
							setUserObj(json);
							AsyncStorage.setItem("userObj", JSON.stringify(json));
							console.log(
								`Update profile successfuly account Id : ${userObj?.user?.id}, email : ${userObj?.user?.email}`
							);
							Toaster.success("Profile updated successfuly");
							Sentry.Native.captureMessage(
								`Update profile successfuly account Id : ${userObj?.user?.id}, email : ${userObj?.user?.email}`,
								"info"
							);
						})
						.catch((error) => {
							console.log(error), Sentry.Native.captureException(error);
						});
		}
	}

	function renderDeleteButton() {
		return (
			<View>
				<TouchableOpacity
					style={{
						padding: 15,
						backgroundColor: COLORS.white,
						justifyContent: "center",
						alignItems: "center",
						borderRadius: 5,
						marginVertical: 5,
						height: 60,
						borderWidth: 2,
						borderColor: COLORS.red,
					}}
					onPress={() =>
						Alert.alert(
							"Delete account ",
							`Are you sure? you want to delete your account`,
							[
								{
									text: "Cancel",
									onPress: () => console.log("Cancel Pressed"),
									style: "cancel",
								},
								{
									text: "Yes",
									onPress: () => {
										handleDelete();
									},
								},
							]
						)
					}
				>
					<Text style={{ color: COLORS.red, fontSize: 16 }}>Unsubscribe</Text>
				</TouchableOpacity>
			</View>
		);
	}

	function renderUpdateButton() {
		return (
			<TouchableOpacity
				style={{
					padding: 15,
					backgroundColor: COLORS.black,
					justifyContent: "center",
					alignItems: "center",
					borderRadius: 5,
					marginVertical: 5,
					height: 60,
				}}
				onPress={() => handleUpdate()}
			>
				{isUpdatePressed ? (
					<ActivityIndicator
						//visibility of Overlay Loading Spinner
						visible={isUpdatePressed}
						color={COLORS.white}
						//Text with the Spinner
						textContent={"Updating..."}
						//Text style of the Spinner Text
						textStyle={{ color: COLORS.white }}
					/>
				) : (
					<Text style={{ color: COLORS.white, fontSize: 16 }}>
						Update Profile
					</Text>
				)}
			</TouchableOpacity>
		);
	}

	function renderInputForm() {
		return (
			<Formik
				initialValues={{
					username: "",
					firstName: "",
					lastName: "",
					gender: "",
					dateofBirth: "",
				}}
				onSubmit={(values) => {
					console.log(values);
					// navigation.navigate("Welcome");
				}}
			>
				{({ handleBlur, handleSubmit, values }) => (
					<StyledFormArea>
						<View
							style={{
								justifyContent: "space-between",
							}}
						>
							<View>
								{/* Upload profile picture */}
								<TouchableOpacity
									onPress={pickImage}
									style={{
										flexDirection: "row",
									}}
								>
									<View
										style={{
											alignItems: "center",
											justifyContent: "center",
										}}
									>
										<Image
											source={
												image
													? { uri: image.assets[0].uri }
													: userObj?.detail?.profile_pic
													? {
															uri: `${userObj?.detail?.profile_pic}`,
													  }
													: require("./../assets/profile-pic.jpeg")
											}
											style={{
												width: 80,
												height: 80,
												borderRadius: 80 / 2,
											}}
										/>
									</View>
									<View style={{ width: 10 }} />
									<TouchableOpacity
										onPress={pickImage}
										style={{
											padding: 15,
											backgroundColor: COLORS.lightGray,
											justifyContent: "center",
											alignItems: "center",
											borderRadius: 5,
											marginVertical: 5,
											height: 60,
										}}
									>
										<Text style={{ color: COLORS.black, fontSize: 16 }}>
											Update Profile Picture
										</Text>
									</TouchableOpacity>
								</TouchableOpacity>

								{/* First Name Text Input */}
								<MyTextInput
									editable={true}
									label="First Name"
									icon="person"
									placeholder={"First Name"}
									placeholderTextColor={darklight}
									onChangeText={(text) => setFirstName(text)}
									onBlur={handleBlur("firstName")}
									value={firstName}
								/>

								{/* Last Name Text Input */}
								<MyTextInput
									editable={true}
									label="Last Name"
									icon="person"
									placeholder={
										userObj?.user ? userObj?.user?.last_name : "Last Name"
									}
									placeholderTextColor={darklight}
									onChangeText={(text) => setLastName(text)}
									onBlur={handleBlur("lastName")}
									value={lastName}
								/>

								<TouchableOpacity
									style={{
										flexDirection: "row",
										padding: 15,
										backgroundColor: COLORS.white,
										justifyContent: "center",
										alignItems: "center",
										borderRadius: 5,
										marginVertical: 15,
										height: 60,
									}}
									onPress={() => {
										SheetManager.show("gender-sheet");
										// showGenderList();
									}}
								>
									<View
										style={{
											left: 10,
											top: 15,
											position: "absolute",
											zIndex: 1,
										}}
									>
										<MaterialCommunityIcons
											name="gender-male-female"
											size={40}
											color={COLORS.primary}
										/>
									</View>

									{gender === "" || gender == null ? (
										<Text style={{ fontSize: 16 }}>
											{" "}
											Please select your gender
										</Text>
									) : (
										<Text style={{ fontSize: 16 }}>{gender}</Text>
									)}
								</TouchableOpacity>

								<TouchableOpacity
									style={{
										flexDirection: "row",
										backgroundColor: COLORS.white,
										height: 60,
										borderRadius: 5,
										paddingLeft: 10,
										alignItems: "center",
										justifyContent: "flex-start",
									}}
									onPress={() => {
										showDatePicker();
									}}
								>
									<Octicons
										name={"calendar"}
										size={30}
										color={COLORS.primary}
									/>
									<Text
										style={{
											fontSize: 16,
											paddingLeft: 30,
										}}
									>
										{dob
											? dob.toDateString()
											: userObj?.detail?.birthday
											? userObj.detail?.birthday
											: "Select date of birth"}
									</Text>
								</TouchableOpacity>

								{/* MessageBox for Success/Error Messages */}
								<MsgBox>{error}</MsgBox>
							</View>

							{renderUpdateButton()}
							{renderDeleteButton()}
						</View>
					</StyledFormArea>
				)}
			</Formik>
		);
	}

	function renderDatePicker() {
		return (
			<DateTimePickerModal
				isVisible={show}
				maximumDate={new Date(maximumYear())}
				mode="date"
				onConfirm={onChange}
				onCancel={() => setShow(false)}
				// style={{ width: 150 }}
			/>
		);
	}
	return (
		<SheetProvider>
			<ToasterContainer />
			<KeyboardAvoidWrapper>
				<View
					style={{
						flex: 1,
						backgroundColor: COLORS.primary,
						paddingTop: 20,
					}}
				>
					<Navbar navigation={navigation} />

					{/* Change Style of Status */}
					<StatusBar
						barStyle="light-content"
						backgroundColor={COLORS.primary}
					/>

					<View style={{ width: "100%", alignItems: "center" }}>
						{/* Headers of Signup Screen */}
						<PageTitle>Edit Profile</PageTitle>

						{renderDatePicker()}

						{/* Use Formik to Build Forms */}
						{renderInputForm()}
					</View>
				</View>
			</KeyboardAvoidWrapper>
		</SheetProvider>
	);
};
// Styles to create Icons and show Password Style
const MyTextInput = ({
	label,
	icon,
	isPassword,
	hidePassword,
	setHidePassword,
	isDate,
	showDatePicker,
	...props
}) => {
	return (
		<View>
			<LeftIcon>
				<Octicons name={icon} size={30} color={COLORS.primary} />
			</LeftIcon>
			<StyledInputLabel>{label}</StyledInputLabel>
			{!isDate && <StyledTextInput {...props} />}
			{isDate && (
				<TouchableOpacity onPress={showDatePicker}>
					<StyledTextInput {...props} />
				</TouchableOpacity>
			)}
			{isPassword && (
				<RightIcon onPress={() => setHidePassword(!hidePassword)}>
					<Ionicons
						name={hidePassword ? "md-eye-off" : "md-eye"}
						size={30}
						color={darklight}
					/>
				</RightIcon>
			)}
		</View>
	);
};
const styles = StyleSheet.create({});

export default EditProfile;
