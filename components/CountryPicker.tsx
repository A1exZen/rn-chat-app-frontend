import { colors } from "@/constants/theme";
import React, { useState } from "react";
import { FlatList, Modal, Text, TouchableOpacity, View } from "react-native";

const COUNTRIES = [
	{ code: "BY", dialCode: "+375", name: "Belarus" },
	{ code: "RU", dialCode: "+7", name: "Russia" },
	{ code: "UA", dialCode: "+380", name: "Ukraine" },
	{ code: "KZ", dialCode: "+7", name: "Kazakhstan" },
	{ code: "US", dialCode: "+1", name: "United States" },
];

type Props = {
	value: string;
	onChange: (dialCode: string) => void;
};

export const CountryPicker: React.FC<Props> = ({ value, onChange }) => {
	const [visible, setVisible] = useState(false);

	return (
		<>
			<TouchableOpacity
				onPress={() => setVisible(true)}
				style={{
					paddingHorizontal: 12,
					paddingVertical: 12,
					borderWidth: 1,
					borderColor: colors.neutral200,
					borderRadius: 12,
					backgroundColor: colors.white,
				}}
			>
				<Text>{value}</Text>
			</TouchableOpacity>

			<Modal visible={visible} transparent animationType="fade">
				<View
					style={{
						flex: 1,
						backgroundColor: "rgba(0,0,0,0.3)",
						justifyContent: "center",
						padding: 20,
					}}
				>
					<View
						style={{
							backgroundColor: "white",
							borderRadius: 14,
							maxHeight: "70%",
						}}
					>
						<FlatList
							data={COUNTRIES}
							keyExtractor={item => item.code}
							renderItem={({ item }) => (
								<TouchableOpacity
									onPress={() => {
										onChange(item.dialCode);
										setVisible(false);
									}}
									style={{ padding: 16 }}
								>
									<Text>{`${item.name} (${item.dialCode})`}</Text>
								</TouchableOpacity>
							)}
						/>
						<TouchableOpacity
							onPress={() => setVisible(false)}
							style={{ padding: 14 }}
						>
							<Text style={{ textAlign: "center", color: "red" }}>Закрыть</Text>
						</TouchableOpacity>
					</View>
				</View>
			</Modal>
		</>
	);
};
