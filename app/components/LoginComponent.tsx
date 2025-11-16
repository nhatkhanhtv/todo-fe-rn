import axios from "axios";
import { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import Profile from "./Profile";
export default function LoginComponent() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [token, setToken] = useState("");

    const handleLogin = async () => {
        try {
            setError("");
            const response = await axios.post(
                "http://10.0.2.2:8000/api/login",
                {
                    email: email,
                    password: password,
                }
            );
            if (response.data.token) {
                setToken(response.data.token);
            }

            console.log(response.data);
        } catch (error) {
            // console.log(error);
            if (axios.isAxiosError(error)) {
                if (error.response) {
                    setError(error.response.data.message);
                }
            }
        }
    };

    return (
            
        <View style={style.container}>
            <Profile token={token} />
            <View>
                <Text style={style.headingText}>Đăng nhập</Text>
            </View>
            {error && (
                <View style={style.inputContainer}>
                    <Text style={{ color: "red" }}>{error}</Text>
                </View>
            )}
            
                
            
            <View style={style.inputContainer}>
                <Text>Email</Text>
                <TextInput
                    style={style.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="Nhập email của bạn..."
                />
            </View>
            <View style={style.inputContainer}>
                <Text>Password</Text>
                <TextInput
                    style={style.input}
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Nhập mật khẩu"
                />
            </View>
            <View>
                <TouchableOpacity
                    style={style.inputButton}
                    onPress={handleLogin}
                >
                    <Text style={style.inputLabelButton}>Đăng nhập</Text>
                </TouchableOpacity>
            </View>
            
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    headingText: {
        fontSize: 24,
        fontWeight: "bold",
    },
    inputContainer: {
        gap: 5,
        width: "80%",
        marginBottom: 5,
    },
    inputLabel: {
        fontSize: 18,
        fontWeight: "semibold",
    },
    input: {
        borderStyle: "solid",
        borderColor: "black",
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        // width: "100%",
        // flex:1,
    },
    inputButton: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderColor: "blue",
        borderRadius: 5,
        backgroundColor: "blue",
    },
    inputLabelButton: {
        fontSize: 16,
        fontWeight: "semibold",
        color: "#fff",
    },
});
