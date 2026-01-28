import react, { useState, useEffect, useContext, useRef } from "react";
import { StatusBar } from "expo-status-bar";
import {
	View,
	TouchableOpacity,
	StyleSheet,
	Text,
	TextInput,
	ActivityIndicator,
} from "react-native";
import { Formik } from "formik";
import { Octicons, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

import {
	StyledContainer,
	InnerContainer,
	PageTitle,
	SubTitle,
	StyledFormArea,
	LeftIcon,
	RightIcon,
	StyledInputLabel,
	StyledTextInput,
	ButtonText,
	colors,
	StyledButton,
	MsgBox,
	Line,
	ExtraText,
	ExtraView,
	TextLink,
	TextLinkContent,
} from "./../components/styles";

// Datetimepicker
// import DateTimePicker from "@react-native-community/datetimepicker";
import DateTimePickerModal from "react-native-modal-datetime-picker";
// Keyboard avoiding View
import KeyboardAvoidWrapper from "../components/KeyboardAvoidingWrapper";

// Colors
const { brand, darklight, primary } = colors;
// import DatePicker from "react-native-date-picker";
import { Context } from "./../components/globalContext";
import { COLORS } from "../constants";
import ActionSheet, {
	SheetProvider,
	registerSheet,
	SheetManager,
	SheetProps,
} from "react-native-actions-sheet";
import { utils } from "react-native-gifted-chat";
import { validateEmail } from "../utils/utils";
import Sentry from "../utils/Sentry";
const Signup = ({ navigation }) => {
	const globalContext = useContext(Context);
	const { domain, setMessage } = globalContext;
	const [hidePassword, setHidePassword] = useState(true);
	const [show, setShow] = useState(false);
	const [date, setDate] = useState(new Date(2000, 0, 1));
	const [username, setUsername] = useState("");
	const [email, setEmail] = useState("");
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [password, setPassword] = useState("");
	const [gender, setGender] = useState("");
	const [error, setError] = useState("");
	const [emailError, setEmailError] = useState();
	const [birthday, setBirthday] = useState("");
	const [isSubmitPressed, setIsSubmitPressed] = useState(false);
	// Actual date of birth to be sent
	const [dob, setDob] = useState();
	const [open, setOpen] = useState(false);
	useEffect(() => {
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

	function maximumYear() {
		const date = new Date();
		date.setFullYear(date.getFullYear() - 6);
		return date.toISOString().split("T")[0];
	}

	const showDatePicker = () => {
		setShow(!show);
	};

	const handleGender = (id, gender) => {
		SheetManager.hide(id);
		{
			gender !== "Cancel" ? setGender(gender) : setGender("");
		}
	};

	function showError(err) {
		setIsSubmitPressed(false);
		setError(err);
	}
	const handleSignup = async () => {
		setIsSubmitPressed(true);
		setError("");
		const dobYearDifference = new Date().getFullYear() - dob.getFullYear();
		console.log(
			"age difference ",
			new Date().getFullYear(),
			dob.getFullYear(),
			dobYearDifference
		);
		console.log(
			`email: ${email} password: ${password} firstname: ${firstName} lastname: ${lastName}, gender:${gender}, Birthday:${birthday}`
		);

		let body = JSON.stringify({
			username: email.toLowerCase(),
			email: email.toLowerCase(),
			first_name: firstName,
			last_name: lastName,
			password: password,
			gender: gender,
			birthday: birthday,
			profile_pic: null,
		});

		try {
			validateEmail(email, setEmailError);

			if (firstName === "") {
				showError("First Name required");
			} else if (lastName === "") {
				showError("Last Name required");
			} else if (password === "") {
				showError("Password required");
			} else if (dobYearDifference <= 6) {
				showError("Age must be more than 6");
			} else if (password.length < 8) {
				showError("Password must be a minimum of 8 characters");
			} else {
				const response = await fetch(`${domain}/api/create-user/`, {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: body,
				});

				if (response.ok) {
					const json = await response.json();

					if (json?.user) {
						setIsSubmitPressed(false);
						navigation.navigate("EnterOtp", {
							userData: json,
							type: "signup",
						});
					} else if (json?.Message) {
						setError(json.Message);
						setIsSubmitPressed(false);
					}
					const setUserContext = () => {
						// user inforamtion
						const user = {
							id: json?.user?.id,
							email: json?.user?.email,
							username: json?.user?.email,
						};
						{
							json?.user?.id ? Sentry.Native.setUser(user) : null;
						}
					};
					setUserContext();

					Sentry.Native.captureMessage(
						`User signup successfully, email: ${json?.user?.email} Id: ${json?.user?.id}`,
						"info"
					);
				} else {
					setIsSubmitPressed(false);
					const json = await response.json();
					setError(json.Message);
				}
			}
		} catch (error) {
			console.log(error);
			Sentry.Native.captureException(error);
		} finally {
			setIsSubmitPressed(false);
		}
	};

	let genderOptions = [
		"Male",
		"Female",
		"Others",
		"Prefer not to say",
		"Cancel",
	];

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

	return (
		<SheetProvider>
			<KeyboardAvoidWrapper>
				<View style={{ flex: 1, padding: 15, paddingTop: 30, height: "100%" }}>
					{/* Change Style of Status */}
					<StatusBar
						barStyle="light-content"
						backgroundColor={COLORS.primary}
					/>
					<InnerContainer>
						{/* Headers of Signup Screen */}
						<PageTitle>Reputable App</PageTitle>
						<SubTitle>Account Signup</SubTitle>

						<DateTimePickerModal
							isVisible={show}
							maximumDate={new Date(maximumYear())}
							mode="date"
							onConfirm={onChange}
							onCancel={() => setShow(false)}
							// style={{ width: 150 }}
						/>

						{/* Use Formik to Build Forms */}
						<Formik
							initialValues={{
								username: "",
								firstName: "",
								lastName: "",
								email: "",
								gender: "",
								dateofBirth: "",
								password: "",
							}}
							onSubmit={(values) => {
								console.log(values);
								// navigation.navigate("Welcome");
							}}
						>
							{({ handleBlur, handleSubmit, values }) => (
								<StyledFormArea>
									{/* UserName Text Input */}
									{/* <MyTextInput
										label="Username"
										icon="person"
										placeholder="Username"
										placeholderTextColor={darklight}
										onChangeText={(text) => setUsername(text)}
										onBlur={handleBlur("username")}
										value={username}
									/> */}
									{/* First Name Text Input */}
									<MyTextInput
										label="First Name"
										icon="person"
										placeholder="First Name"
										placeholderTextColor={darklight}
										onChangeText={(text) => setFirstName(text)}
										onBlur={handleBlur("firstName")}
										value={firstName}
									/>

									{/* Last Name Text Input */}
									<MyTextInput
										label="Last Name"
										icon="person"
										placeholder="Last Name"
										placeholderTextColor={darklight}
										onChangeText={(text) => setLastName(text)}
										onBlur={handleBlur("lastName")}
										value={lastName}
									/>

									{/* Email Address Text Input */}
									<MyTextInput
										label="Email Address"
										icon="mail"
										placeholder="Email Address"
										placeholderTextColor={darklight}
										onChangeText={(text) => setEmail(text)}
										onBlur={handleBlur("email")}
										value={email}
										keyboardType="email-address"
									/>

									{/* Gender Picker */}
									<Label label={"Gender"} />
									<TouchableOpacity
										style={{
											flexDirection: "row",
											padding: 15,
											backgroundColor: COLORS.white,
											justifyContent: "center",
											alignItems: "center",
											borderRadius: 5,
											marginVertical: 5,
											height: 60,
										}}
										onPress={() => {
											SheetManager.show("gender-sheet");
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

										{gender === "" ? (
											<Text style={{ fontSize: 16 }}>
												{" "}
												Please select your gender
											</Text>
										) : (
											<Text style={{ fontSize: 16 }}>{gender}</Text>
										)}
									</TouchableOpacity>

									{/* Date Picker */}
									<Label label={"Date of birth"} />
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
											{dob ? dob.toDateString() : "Select date of birth"}
										</Text>
									</TouchableOpacity>

									{/* Password Input */}
									<MyTextInput
										label="Password"
										icon="lock"
										placeholder="Password"
										placeholderTextColor={darklight}
										onChangeText={(text) => setPassword(text)}
										onBlur={handleBlur("password")}
										value={password}
										secureTextEntry={hidePassword}
										isPassword={true}
										hidePassword={hidePassword}
										setHidePassword={setHidePassword}
									/>

									{/* MessageBox for Success/Error Messages */}
									<MsgBox>{emailError ? emailError : error}</MsgBox>

									{/* Signup Button onPress send the data to Backend */}
									<TouchableOpacity
										style={{
											padding: 15,
											backgroundColor: COLORS.white,
											justifyContent: "center",
											alignItems: "center",
											borderRadius: 5,
											marginVertical: 5,
											height: 60,
										}}
										disabled={isSubmitPressed}
										onPress={() => handleSignup()}
									>
										{isSubmitPressed ? (
											<ActivityIndicator
												//visibility of Overlay Loading Spinner
												visible={isSubmitPressed}
												color={COLORS.black}
												//Text with the Spinner
												textContent={"Signing Up..."}
												//Text style of the Spinner Text
												textStyle={{ color: COLORS.white }}
											/>
										) : (
											<Text style={{ color: COLORS.primary, fontSize: 20 }}>
												Signup
											</Text>
										)}
									</TouchableOpacity>
									<Line />

									{/* Check If User have an Account */}
									<ExtraView>
										<ExtraText>Already have an account?</ExtraText>
										<TextLink onPress={() => navigation.navigate("Login")}>
											<TextLinkContent> Login</TextLinkContent>
										</TextLink>
									</ExtraView>
								</StyledFormArea>
							)}
						</Formik>
					</InnerContainer>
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
const Label = ({ label }) => {
	return (
		<Text
			style={{
				color: COLORS.white,
				fontSize: 13,
				textAlign: "left",
			}}
		>
			{label}
		</Text>
	);
};

const styles = StyleSheet.create({
	picker: {
		marginVertical: 30,
		width: 300,
		padding: 10,
		borderWidth: 1,
		borderColor: "#666",
		color: COLORS.white,
	},
	background: {
		position: "absolute",
		left: 0,
		right: 0,
		top: 0,
		height: "110%",
	},
});

export default Signup;
