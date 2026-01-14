import { styles } from "@/styles";
import {
	TouchableHighlight,
	Text,
	TouchableWithoutFeedback,
	View,
	Animated,
} from "react-native";
import React, { useRef } from "react";

interface AnimatedButtonProps {
	action: "higher" | "lower";
	onPress: () => void;
}

const AnimatedButton: React.FC<AnimatedButtonProps> = ({ action, onPress }) => {
	const opacity = useRef(new Animated.Value(1));
	return (
		<TouchableWithoutFeedback
			onPress={() => {
				Animated.timing(opacity.current, {
					toValue: 0.2,
					duration: 800,
					useNativeDriver: true,
				}).start(() => {
					onPress();
				});
			}}
		>
			<Animated.View
				style={[
					styles.guessButton,
					action === "higher" ? styles.buttonGreen : styles.buttonRed,
					{ opacity: opacity.current },
				]}
			>
				<Text style={styles.guessButtonText}>{action}</Text>
			</Animated.View>
		</TouchableWithoutFeedback>
	);
};

export default AnimatedButton;
