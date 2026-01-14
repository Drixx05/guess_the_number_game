import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#fff",
		alignItems: "center",
		justifyContent: "center",
	},
	button: {
		width: 300,
		height: 300,
		backgroundColor: "lightblue",
		borderRadius: 150,
		display: "flex",
		justifyContent: "space-around",
		alignItems: "center",
	},
	buttonText: {
		fontSize: 48,
		color: "white",
	},
	guessButton: {
		display: "flex",
		justifyContent: "space-around",
		alignItems: "center",
		borderRadius: 15,
		padding: 30,
		marginVertical: 15,
	},
	buttonRed: {
		backgroundColor: "red",
	},
	buttonGreen: {
		backgroundColor: "green",
	},
	guessButtonText: {
		fontSize: 24,
		color: "white",
		textTransform: "capitalize",
	},
	baseNumber: {
		fontSize: 48,
		marginBottom: 30,
	},
	resultText: {
		fontSize: 24,
		color: "#000",
		marginBottom: 20,
		textAlign: "center",
		paddingHorizontal: 20,
	},
});
