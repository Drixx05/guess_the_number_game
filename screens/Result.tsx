import { styles } from "@/styles";
import { Text, View } from "react-native";
import { useRoute } from "@react-navigation/native";
import LottieView from "lottie-react-native";

export const Result: React.FC = () => {
	const route = useRoute();
	const { winner, score, baseNumber, choice } = route.params as {
		winner: boolean;
		score: number;
		baseNumber: number;
		choice: "higher" | "lower";
	};
	return (
		<View style={styles.container}>
			<Text style={styles.resultText}>
				{winner ? "Winner winner, chicken dinner!" : "You lose!"}
			</Text>
			<Text style={styles.resultText}>
				You guessed {choice} than {baseNumber} and the score was {score}.
			</Text>
			{winner ? (
				<LottieView
					autoPlay
					loop={false}
					style={{ width: 200, height: 200 }}
					source={require("@/assets/animations/winner.json")}
				/>
			) : (
				<LottieView
					autoPlay
					loop={false}
					style={{ width: 200, height: 200 }}
					source={require("@/assets/animations/loser.json")}
				/>
			)}
		</View>
	);
};
