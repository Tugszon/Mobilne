import { RootStackParamList } from "@/app/(tabs)";
import { GlobalStyles } from "@/app/(tabs)/GlobalSheet";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Button, Text, View } from "react-native";

export default function HomeScreen({ navigation }: HomeScreenProps) {
  return (
    <View style={GlobalStyles.container}>
      <Text style={GlobalStyles.title}>Lista wydarzeń</Text>

      <Button
        title="Przejdź do szczegółów"
        onPress={() =>
          navigation.navigate("Details", {
            title: "Wykład React",
            description: "Sala GM-46, 9:45",
          })
        }
      />
    </View>
  );
}
type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
};
