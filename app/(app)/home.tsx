import Loading from "@/components/Loading";
import { useAuthStore } from "@/store/authStore";
import { Redirect } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Home = () => {
	const { isAuthenticated, isLoading } = useAuthStore();

	if (isLoading) return <Loading />;
	if (!isAuthenticated) return <Redirect href="/(auth)/welcome" />;

	return (
		<View>
			<Text>Home</Text>
		</View>
	);
};

export default Home;

const styles = StyleSheet.create({});
