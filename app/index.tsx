import { Text, View } from "react-native";
import TimerComponent from "./components/exercise1/TimerComponent.tsx";
import UserProfile from "./components/exercices2/UserProfile.tsx";
export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
     
      <UserProfile/>

    </View>
  );
}
