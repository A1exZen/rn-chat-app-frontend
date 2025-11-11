import { colors } from "@/constants/theme";
import { BlurView } from "expo-blur";
import { Route, usePathname, useRouter } from "expo-router";
import {
	ContactRound,
	MessagesSquare,
	Phone,
	Settings,
} from "lucide-react-native";
import React, { useEffect } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import Typo from "../Typo";
const tabs: { key: string; label: string; icon: any; href: Route }[] = [
	{
		key: "contacts",
		label: "Контакты",
		icon: ContactRound,
		href: "/(app)/contacts",
	},
	{ key: "chats", label: "Чаты", icon: MessagesSquare, href: "/(app)/home" },
	{ key: "calls", label: "Звонки", icon: Phone, href: "/(app)/calls" },
	{
		key: "settings",
		label: "Настройки",
		icon: Settings,
		href: "/(app)/settings",
	},
];
const Navbar = () => {
	const pathname = usePathname();
	const router = useRouter();
	const [active, setActive] = React.useState("chats");
	useEffect(() => {
		if (pathname?.startsWith("/contacts")) setActive("contacts");
		else if (pathname?.startsWith("/calls")) setActive("calls");
		else if (pathname?.startsWith("/settings")) setActive("settings");
		else setActive("chats");
	}, [pathname]);
	console.log(pathname);
	return (
		<BlurView
			intensity={40}
			tint="light"
			experimentalBlurMethod="dimezisBlurView"
			style={styles.bottomBar}
		>
			{" "}
			{tabs.map(tab => {
				const Icon = tab.icon;
				const isActive = active === tab.key;
				return (
					<TouchableOpacity
						key={tab.key}
						activeOpacity={0.8}
						onPress={() => pathname !== tab.href && router.replace(tab.href)}
						style={styles.bottomItem}
					>
						{" "}
						<View style={[styles.pill, isActive && styles.pillActive]}>
							{" "}
							<Icon
								size={20}
								color={isActive ? "#fff" : colors.neutral900}
							/>{" "}
							<Typo size={10} color={isActive ? "#fff" : colors.neutral900}>
								{" "}
								{tab.label}{" "}
							</Typo>{" "}
						</View>{" "}
					</TouchableOpacity>
				);
			})}{" "}
		</BlurView>
	);
};
export default Navbar;
const styles = StyleSheet.create({
	bottomBar: {
		position: "absolute",
		left: 16,
		right: 16,
		bottom: 16,
		borderRadius: 999,
		flexDirection: "row",
		justifyContent: "space-around",
		alignItems: "center",
		paddingVertical: 5,
		overflow: "hidden",
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.05,
		shadowRadius: 6,
		elevation: 2,
	},
	bottomItem: { flex: 1, alignItems: "center", gap: 3 },
	pill: {
		minWidth: 70,
		borderRadius: 999,
		flexDirection: "column",
		alignItems: "center",
		gap: 6,
		paddingHorizontal: 12,
		paddingVertical: 6,
	},
	pillActive: {
		backgroundColor: colors.primary,
		borderRadius: 999,
		paddingHorizontal: 12,
		paddingVertical: 6,
	},
});
