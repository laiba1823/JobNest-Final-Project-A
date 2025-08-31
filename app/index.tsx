// app/index.tsx
import { Redirect } from "expo-router";

export default function Index() {
  // App launch hote hi SplashScreen pe redirect karega
  return <Redirect href="/SplashScreen" />;
}
