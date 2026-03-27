import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Pressable } from "react-native";
import { ScrollView } from "react-native-reanimated/lib/typescript/Animated";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ScrollView
      style={{ width: "100%" }}
      contentContainerStyle={{ alignItems: "center" }}
    >
      {events.map((event) => (
        <Pressable
          key={event.id}
          onPress={() =>
            setSelectedId(selectedId === event.id ? null : event.id)
          }
          style={{ width: "100%", alignItems: "center" }}
        >
          <ListItem
            title={event.title}
            description={event.description}
            localization={event.localization}
            isHighligted={selectedId === event.id}
          />
        </Pressable>
      ))}
    </ScrollView>


    // <Stack.Navigator>
    //   <Stack.Screen name="Home" component={HomeScreen} />
    //   <Stack.Screen name="Details" component={DetailsScreen} />
    // </Stack.Navigator>
  );
}

export const events = {
  {
    id:1;
    title: "Wykład React",
    description: "Sala A1, 10:00"
  }
}

export type RootStackParamList = {
  Home: undefined;
  Details: { title: string; description: string };
};

// export default function App() {
//   const [count, setCount] = useState<number>(0);
//   const [modalVisible, setModalVisible] = useState(false);

//   return (
//     <View style={styles.container}>
//       <Modal
//         animationType="fade"
//         transparent={true}
//         visible={modalVisible}
//         onRequestClose={() => {
//           Alert.alert("Modal has been closed.");
//           setModalVisible(!modalVisible);
//         }}
//       >
//         <View style={styles.centeredView}>
//           <Text>Hello World!</Text>
//           <Button
//             title="przeproś żyda"
//             onPress={() => setModalVisible(!modalVisible)}
//           />
//         </View>
//       </Modal>
//       <Header />
//       <Text style={styles.title}>Smart Campus</Text>
//       <Text style={styles.subtitle}>Moja pierwsza aplikacja mobilna</Text>
//       <Text style={styles.title}>Licznik:</Text>
//       <Text style={styles.title}>{count}</Text>
//       <Button title="Zwiększ" onPress={() => setCount(count + 1)} />
//       <Button title="udeż żyda" onPress={() => setModalVisible(true)} />
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// function Header() {
//   return (
//     <View>
//       <Text style={{ fontSize: 24, textAlignVertical: "top" }}>
//         Aplikacja Studencka
//       </Text>
//     </View>
//   );
// }
