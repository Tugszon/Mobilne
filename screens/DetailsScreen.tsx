import { RootStackParamList } from "@/app/(tabs)";
import { GlobalStyles } from "@/app/(tabs)/GlobalSheet";
import { RouteProp } from "@react-navigation/native";
import { Text, View } from "react-native";

type DetailsScreenRouteProp = RouteProp<RootStackParamList, "Details">;

type DetailsScreenProps = {
  route: DetailsScreenRouteProp;
};

export default function DetailsScreen({ route }: DetailsScreenProps) {
  const { title, description } = route.params;

  return (
    <View style={GlobalStyles.container}>
      <Text style={GlobalStyles.title}>{title}</Text>
      <Text>{description}</Text>
    </View>
  );
}
