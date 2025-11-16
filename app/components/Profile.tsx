import axios from "axios";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

type PropType = {
    token: string;
};
export default function Profile(props: PropType) {
    const { token } = props;
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");

    const getProfile = async () => {
        const response = await axios.get("http://10.0.2.2:8000/api/profile", {
            headers: {
                Authorization: "Bearer " + token,
            },
        });
        const dataResponse = response.data;
        setName(dataResponse.name);
        setEmail(dataResponse.email);
        console.log(response.data);
    };

    useEffect(() => {
        if (token != "") {
            getProfile();
        }
    }, [token]);
    return (
        <View>
            <Text>Email: {email}</Text>
            <Text>Name: {name}</Text>
        </View>
    );
}
