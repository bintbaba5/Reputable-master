import React, { Component, useContext, useState } from "react";
import {
  Text,
  View,
  Pressable,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Image,
  TouchableOpacity,
} from "react-native";
// import Fonts from "../common/assets/fonts";
import { COLORS } from "../constants";
import { Ionicons } from "@expo/vector-icons";
import { Context } from "./../components/globalContext";
const ForgotPassword = ({ navigation }) => {
  const globalContext = useContext(Context);
  const { domain, setMessage } = globalContext;
  const [email, setEmail] = useState("");
  const [disabledbutton, setDisabledbutton] = useState(false);
  const [messageForgot, setMessageForgot] = useState("");
  const forgotPassword = require("../assets/images/Forgot.png");
  const handleForget = () => {
    setDisabledbutton(true);
    let body = JSON.stringify({ email: email });
    fetch(`${domain}/api/forget_password/`, {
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
          setMessageForgot("Email doesn't exist");
          setDisabledbutton(false);
          // throw res.json();
        }
      })
      .then((json) => {
        if (json) {
          console.log(json);
          console.log("Forgot successful");

          navigation.navigate("EnterOtp", { userData: json, type: "forgot" });
          setDisabledbutton(false);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <KeyboardAvoidingView behavior="position" style={styles.mainCon}>
      <View style={{ padding: 20, paddingTop: 20 }}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back-circle-outline" size={30} />
        </Pressable>
      </View>
      <View style={{ position: "relative", bottom: 30 }}>
        <View style={styles.loginIcon}>
          <Image
            source={forgotPassword}
            style={{ width: 400, height: 300 }}
            resizeMode="contain"
          />
        </View>
        <View style={styles.container}>
          <View style={styles.loginLblCon}>
            <Text style={styles.loginLbl}>Forgot Password?</Text>
          </View>
          <View style={styles.forgotDes}>
            <Text>{""}</Text>
            <Text style={styles.forgotDesLbl}>
              Don't worry! It happens, please enter the address associated with
              your account
            </Text>
          </View>
          <View style={styles.formCon}>
            <View style={styles.textBoxCon}>
              <View style={styles.at}>
                <Ionicons
                  name="at-circle-outline"
                  size={20}
                  color={COLORS.white}
                />
              </View>
              <View style={styles.textCon}>
                <TextInput
                  style={styles.textInput}
                  placeholder={"Email ID"}
                  placeholderTextColor={"#fff"}
                  value={email}
                  onChangeText={(text) => setEmail(text.toLowerCase())}
                />
                {messageForgot ? (
                  <View style={{ flexDirection: "row" }}>
                    <Ionicons
                      name="alert-circle-outline"
                      size={20}
                      color={COLORS.error}
                    />
                    <Text style={{ color: COLORS.error, fontSize: 16 }}>
                      {messageForgot}
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>
          </View>

          <View style={[styles.loginCon, { marginTop: 40 }]}>
            <TouchableOpacity
              disabled={disabledbutton}
              style={styles.LoginBtn}
              onPress={handleForget}
            >
              <Text style={styles.loginBtnLbl}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  mainCon: {
    backgroundColor: COLORS.white,
    flex: 1,
  },
  loginIcon: {
    alignSelf: "center",
  },
  formCon: {
    flexDirection: "column",
    justifyContent: "space-around",
  },
  container: {
    paddingHorizontal: 20,
    // marginTop: 50,
    height: 550,
    backgroundColor: COLORS.primary,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  loginLblCon: {
    position: "relative",
    bottom: 0,
  },
  loginLbl: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "bold",
    // fontFamily: Fonts.type.NotoSansExtraBold,
  },
  at: {
    alignSelf: "center",
    width: "10%",
  },

  textBoxCon: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  textCon: {
    width: "90%",
  },

  textInput: {
    borderBottomColor: "#aaa",
    borderWidth: 1,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    color: "#fff",
    fontSize: 16,
    // fontFamily: Fonts.type.NotoSansMedium,
    height: 40,
  },

  LoginBtn: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
  },
  loginBtnLbl: {
    textAlign: "center",
    fontSize: 16,
    // fontFamily: Fonts.type.NotoSansBlack,
    color: COLORS.black,
    paddingVertical: 10,
  },

  forgotDes: {
    position: "relative",
    bottom: 5,
  },
  forgotDesLbl: {
    color: "#fff",
    // fontFamily: Fonts.type.NotoSansRegular,
  },
});
