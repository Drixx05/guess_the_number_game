import { Alert, View } from "react-native";
import { styles } from "@/styles";
import { Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import React from "react";
import {
	State,
	TapGestureHandler,
	TapGestureHandlerStateChangeEvent,
	GestureHandlerRootView,
	LongPressGestureHandler,
	LongPressGestureHandlerStateChangeEvent,
} from "react-native-gesture-handler";

type RootStackParamList = {
	Home: undefined;
	Game: undefined;
	Result: undefined;
};

type HomeScreenNavigationProp = NativeStackNavigationProp<
	RootStackParamList,
	"Home"
>;

const Home: React.FC = () => {
	const navigation = useNavigation<HomeScreenNavigationProp>();

	function onLongPress(e: LongPressGestureHandlerStateChangeEvent) {
		if (e.nativeEvent.state === State.ACTIVE) {
			navigation.navigate("Game");
		}
	}

	function onTap(e: TapGestureHandlerStateChangeEvent) {
		if (e.nativeEvent.state === State.ACTIVE) {
			Alert.alert("Press longer to start the game");
		}
	}

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<View style={styles.container}>
				<TapGestureHandler onHandlerStateChange={onTap}>
					<LongPressGestureHandler
						onHandlerStateChange={onLongPress}
						minDurationMs={600}
					>
						<View style={styles.button}>
							<Text style={styles.buttonText}>Start the game</Text>
						</View>
					</LongPressGestureHandler>
				</TapGestureHandler>
			</View>
		</GestureHandlerRootView>
	);
};

export default Home;
