import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LoginComponent from "../components/LoginComponent";

export default function Index() {
    return (
        <SafeAreaView style={style.container} >
        <View style={style.container} >
            {/* <Text>Index page</Text> */}
            <LoginComponent />
        </View>
        </SafeAreaView>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
    },
    sectionContainer: {
        flex: 1,
    },
});
