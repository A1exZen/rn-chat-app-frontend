import { ScreenWrapperProps } from "@/types";
import React from "react";
import {
	Dimensions,
	ImageBackground,
	Platform,
	StatusBar,
	StyleSheet,
	View,
} from "react-native";

const { height } = Dimensions.get("window");

const ScreenWrapper = ({
	style,
	children,
	showPattern = false,
	isModal = false,
	bgOpacity = 1,
}: ScreenWrapperProps) => {
	let paddingTop = Platform.OS === "ios" ? height * 0.06 : 40;
	let paddingBottom = 0;

	if (isModal) {
		paddingTop = Platform.OS === "ios" ? height * 0.02 : 45;
		paddingBottom = height * 0.02;
	}

	return (
		<ImageBackground
			style={{
				flex: 1,
			}}
			imageStyle={{ opacity: showPattern ? bgOpacity : 0 }}
			source={require("@/assets/images/grid.png")}
		>
			<View
				style={[
					{
						flex: 1,
						paddingTop,
						paddingBottom,
					},
					style,
				]}
			>
				<StatusBar barStyle={"dark-content"} backgroundColor="transparent" />
				{children}
			</View>
		</ImageBackground>
	);
};

export default ScreenWrapper;

const styles = StyleSheet.create({});

// src/components/ScreenWrapper.tsx
// import React from "react";
// import {
//   ImageBackground,
//   KeyboardAvoidingView,
//   Platform,
//   StatusBar,
//   StyleProp,
//   View,
//   ViewStyle,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";

// type ScreenWrapperProps = {
//   children: React.ReactNode;
//   style?: StyleProp<ViewStyle>;
//   showPattern?: boolean;
//   isModal?: boolean;
//   bgOpacity?: number;
// };

// const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
//   children,
//   style,
//   showPattern = false,
//   isModal = false,
//   bgOpacity = 1,
// }) => {
//   return (
//     <ImageBackground
//       style={{ flex: 1 }}
//       source={require("@/assets/images/bg-image.png")}
//       imageStyle={{ opacity: showPattern ? bgOpacity : 0 }}
//     >
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === "ios" ? "padding" : undefined}
//       >
//         <SafeAreaView
//           style={[
//             {
//               flex: 1,
//             },
//             style,
//           ]}
//           edges={isModal ? ["bottom"] : ["top", "bottom", "left", "right"]}
//         >
//           <StatusBar
//             barStyle="light-content"
//             backgroundColor="transparent"
//             translucent
//           />
//           {children}
//         </SafeAreaView>
//       </KeyboardAvoidingView>
//     </ImageBackground>
//   );
// };

// export default ScreenWrapper;
