import { useState, useMemo } from "react";
import {
	Alert,
	Button,
	StatusBar,
	View,
	Text,
	TouchableHighlight,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { styles } from "@/styles";
import React from "react";
import AnimatedButton from "@/components/AnimatedButton";

type RootStackParamList = {
	Home: undefined;
	Game: undefined;
	Result: {
		winner: boolean;
		score: number;
		baseNumber: number;
		choice: "higher" | "lower";
	};
};

type GameScreenNavigationProp = NativeStackNavigationProp<
	RootStackParamList,
	"Game"
>;

const Game: React.FC = () => {
	const [choice, setChoice] = useState<"higher" | "lower" | "">("");

	// Utiliser useMemo pour générer les nombres une seule fois
	const baseNumber = useMemo(() => Math.floor(Math.random() * 100), []);
	const score = useMemo(() => Math.floor(Math.random() * 100), []);

	const navigation = useNavigation<GameScreenNavigationProp>();

	useEffect(() => {
		if (choice) {
			const winner =
				(choice === "higher" && score > baseNumber) ||
				(choice === "lower" && score < baseNumber);

			// Naviguer vers Result avec les paramètres
			navigation.navigate("Result", {
				winner,
				score,
				baseNumber,
				choice,
			});
		}
	}, [choice, baseNumber, score, navigation]);

	return (
		<View style={styles.container}>
			<StatusBar barStyle={"dark-content"} />
			<Text style={styles.baseNumber}>Higher or lower than {baseNumber}?</Text>
			<AnimatedButton action="higher" onPress={() => setChoice("higher")} />
			<AnimatedButton action="lower" onPress={() => setChoice("lower")} />
		</View>
	);
};

export default Game;
