import { Image, Text, TouchableOpacity, View } from "react-native";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Foundation from "@expo/vector-icons/Foundation";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { authAtom } from "../App";
import { useAtom } from "jotai";

const Navbar = ({ back = false }) => {
  const router = useNavigation();
  const [auth, setAuth] = useAtom(authAtom);

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: "4%",
        height: 70,
        paddingTop: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
        }}
      >
        {back && (
          <TouchableOpacity
            style={{
              flexDirection: "row",
              alignItems: "center",
            }}
            onPress={() => router.goBack()}
          >
            <Ionicons name="chevron-back" size={18} color="black" />
            <Text style={{ color: "#27272a", fontSize: 16 }}>Geri</Text>
          </TouchableOpacity>
        )}
        <Text
          style={{
            color: "#27272a",
            fontSize: 24,
            fontWeight: "900",
            textAlign: "center",
          }}
        >
          DigiGFP <FontAwesome5 name="plus" size={20} color="#27272a" />
        </Text>
      </View>
      <View
        style={{
          flexDirection: "row",
          gap: 10,
          //   backgroundColor: "rgba(0, 0, 0, 0.05)",
          paddingHorizontal: 16,
          paddingVertical: 5,
          borderRadius: 50,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
          }}
        >
          <Foundation name="foot" size={24} color="#27272a" />
          <Text
            style={{
              color: "#27272a",
              fontSize: 16,
              fontWeight: "900",
            }}
          >
            {auth.foot ?? 0}
          </Text>
        </View>
        <View style={{ width: 1, backgroundColor: "#27272a" }} />
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
          }}
        >
          <Foundation name="star" size={24} color="#27272a" />
          <Text
            style={{
              color: "#27272a",
              fontSize: 16,
              fontWeight: "900",
            }}
          >
            {auth.point ?? 0}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default Navbar;
