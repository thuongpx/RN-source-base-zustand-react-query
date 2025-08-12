import { Redirect } from "expo-router";
import React from "react";

export default function Index() {
  const isLoggedIn = false;

  if (isLoggedIn) {
    return <Redirect href={"/(tabs)"} />;
  }

  return <Redirect href={"/(auth)/sign-in"} />;
};


