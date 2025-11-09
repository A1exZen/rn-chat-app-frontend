import React from "react";
import { TextInputProps, TextProps, TextStyle, ViewStyle } from "react-native";
import { TextInput } from "react-native-gesture-handler";

export type TypoProps = {
	size?: number;
	color?: string;
	fontWeight?: TextStyle["fontWeight"];
	children?: any | null;
	style?: TextStyle;
	textProps?: TextProps;
}

export interface UserProps {
	email?: string;
	name: string;
	avatar?: string;
	id?: string;
}

export interface UserDataProps {
	name: string;
	email: string;
	avatar?: string;
}

export interface InputProps extends TextInputProps {
	icon?: React.ReactNode;
	containerStyle?: ViewStyle;
	inputStyle?: TextStyle;
	inputRef?: React.RefObject<TextInput>;
}

export interface DecodedTokenProps {
	user: UserProps;
	exp: number;
	iat?: number;
}

export type AuthContextProps = {
	token: string | null;
	user: UserProps | null;
	signIn: (email: string, password: string) => Promise<void>;
	singUp: (email: string, password: string, name: string, avatar?: string) => Promise<void>;
	signOut: () => Promise<void>;
	updateToken: (token: string) => Promise<void>;
}

export type ScreenWrapperProps = {
	style?: ViewStyle;
	children?: React.ReactNode;
	isModal?: boolean;
	showPattern?: boolean;
	bgOpacity?: number;
}

export type ResponseProps = {
	success: boolean;
	data?: any;
	msg?: string;
}


export type ButtonProps = {
	style?: ViewStyle;
	onPress?: () => void;
	children?: any | null;
	loading?: boolean;
}

export type BackButtonProps = {
	style?: ViewStyle;
	iconSize?: number;
	color?: string;
}