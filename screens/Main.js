import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
} from "react-native";
import Navbar from "../components/Navbar";
import { LinearGradient } from "expo-linear-gradient";
import Foundation from "@expo/vector-icons/Foundation";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useLanguage } from "../context/LanguageContext";
import axios from "axios";

const Main = ({ navigation }) => {
  const { t } = useLanguage();

  const sustainabilityTips = [
    {
      id: 1,
      text: "Standart bir e-posta yaklaşık 4 gram CO2 emisyonuna sahiptir.",
    },
    {
      id: 2,
      text: "Mail gönderirken ek göndermek yerine dosya aktarım sitelerinin kullanımını artırmak karbon ayak izinizi azaltır.",
    },
    {
      id: 3,
      text: "Musluk suyunu diş fırçalarken açık bırakmak, gereksiz yere su tüketimine yol açar.",
    },
    {
      id: 4,
      text: "Bahçe sulama işlemi için yağmur suyu toplamak sürdürülebilir bir seçenektir.",
    },
    {
      id: 5,
      text: "Bulaşık makinesini tam kapasitesiyle çalıştırmak, aynı miktarda su ve enerji kullanarak daha fazla işlemi bir araya getirmek anlamına gelir.",
    },
    {
      id: 6,
      text: "Evde kağıt tüketimini azaltmak için elektronik ortamda not almak ve belgeleri dijital olarak saklamak gerekmektedir.",
    },
    {
      id: 7,
      text: "Elektronik ortamda not almak ve belgeleri dijital olarak saklamak kağıt israfını önler.",
    },
    {
      id: 8,
      text: "Tek kullanımlık plastik ürünler yerine taşınabilir su şişesi ve yemek kapları kullanmak karbon ayak izini azaltır.",
    },
    {
      id: 9,
      text: "Günlük yaşantınızda özel araç yerine toplu taşıma araçlarını tercih etmeniz karbon ayak izinizi azaltır.",
    },
    {
      id: 10,
      text: "Alışveriş yaparken geri dönüştürülebilir etiketlere dikkat etmek çevre dostu ürünleri destekler.",
    },
    {
      id: 11,
      text: "Evde yiyecek atıklarını azaltmak için atık gıdaları kompost yapmak etkili bir seçenektir.",
    },
    {
      id: 12,
      text: "Ambalajsız ürünleri tercih etmek çevresel etkileri azaltmak açısından önemlidir.",
    },
    {
      id: 13,
      text: "Evde enerji tasarrufu sağlamak için doğal ışığı daha iyi kullanmak sürdürülebilir bir tercihtir.",
    },
    {
      id: 14,
      text: "Gıdaların son kullanma tarihine dikkat etmek gıda israfını önlemek için etkili bir davranıştır.",
    },
    {
      id: 15,
      text: "Plastik ürünleri tekrar kullanmak evde plastik dönüşümüne katkı sağlar.",
    },
    {
      id: 16,
      text: "Günlük ulaşımda elektrikli araç kullanmak karbon ayak izini azaltır.",
    },
    {
      id: 17,
      text: "Dizel ve benzinli yakıtlar fosil yakıttır ve karbon emisyonlarını artırarak iklim değişikliğine katkıda bulunur.",
    },
    {
      id: 18,
      text: "Aracı hızlı sürmek yakıt tüketimini artırır ve karbon emisyonlarını yükseltir.",
    },
    {
      id: 19,
      text: "Aracı yavaş sürmek yakıt verimliliğini artırır ve karbon ayak izini azaltır.",
    },
    {
      id: 20,
      text: "Cam üretimi daha fazla enerji tüketebilir, bu yüzden metal su şişeleri daha sürdürülebilir bir alternatiftir.",
    },
    {
      id: 21,
      text: "Bez peçeteler tekrar kullanılabilir olduğu için kağıt tüketimini azaltır.",
    },
    {
      id: 22,
      text: "Bekleme modundaki cihazlar enerji tüketebilir, bu nedenle tamamen kapatmak tasarruf sağlar.",
    },
    {
      id: 23,
      text: "Su ısıtıcısını sürekli açık bırakmak enerji israfına yol açar.",
    },
    {
      id: 24,
      text: "Güneş panelleri fazla enerji üretebilir ama fatura tamamen ortadan kalkmayabilir.",
    },
    {
      id: 25,
      text: "LED ampuller daha az enerji tüketir ve daha uzun ömürlüdür.",
    },
    {
      id: 26,
      text: "Güneş enerjisi panelleri temiz ve sürdürülebilir enerji üretimi sağlar.",
    },
    {
      id: 27,
      text: "Güneş panelleri fazla enerjiyi şebekeye satabilir veya depolayabilir.",
    },
    {
      id: 28,
      text: "Tam dolu bulaşık makinesi kullanmak su israfını önlemek için etkilidir.",
    },
    { id: 29, text: "Kısa ve etkili duşlar almak su tasarrufu sağlar." },
    {
      id: 30,
      text: "Belgeleri dijital ortamda saklamak çevre için sürdürülebilir bir tercihtir.",
    },
    {
      id: 31,
      text: "Kendi su şişeni ve yemek kabını kullanmak plastik tüketimini azaltır.",
    },
    {
      id: 32,
      text: "Toplu taşıma araçlarını tercih etmek karbon ayak izini azaltır.",
    },
    {
      id: 33,
      text: "Sürdürülebilirlik ve organik etiketlere dikkat etmek çevre dostu alışverişi destekler.",
    },
    {
      id: 34,
      text: "Enerji tasarruflu ve sürdürülebilir etiketler çevre dostu ürünleri belirlemede önemlidir.",
    },
    {
      id: 35,
      text: "Atık gıdaları kompost yapmak çevresel olarak sürdürülebilir bir uygulamadır.",
    },
    {
      id: 36,
      text: "Eski cihazları geri dönüşüme vermek çevreye zararı azaltır ve kaynakları korur.",
    },
    {
      id: 37,
      text: "Mevcut cihazları uzun süre kullanmak kaynak israfını azaltır.",
    },
    {
      id: 38,
      text: "Ambalajsız ürünleri tercih etmek ambalaj atıklarını azaltır.",
    },
    {
      id: 39,
      text: "Gıdaların son kullanma tarihine dikkat etmek israfı azaltır.",
    },
    {
      id: 40,
      text: "Plastikleri geri dönüşüm kutusuna atmak geri dönüşüm sürecine katkı sağlar.",
    },
    {
      id: 41,
      text: "Elektrikli araçlar sıfır emisyon sağlar ancak enerji üretim kaynağına göre dolaylı emisyon olabilir.",
    },
    {
      id: 42,
      text: "Sakin sürüş yakıt verimliliğini artırır ve karbon ayak izini azaltır.",
    },
    {
      id: 43,
      text: "Bisiklet kullanımı hem çevreyi hem de sağlığı olumlu etkiler.",
    },
    {
      id: 44,
      text: "Metal su şişeleri dayanıklıdır ve uzun süreli kullanım sağlar.",
    },
    {
      id: 45,
      text: "Bez peçeteler tekrar kullanılabilir olduğu için çevre dostudur.",
    },
    {
      id: 46,
      text: "Su ısıtıcısını düşük sıcaklığa ayarlamak enerji tasarrufu sağlar.",
    },
    {
      id: 47,
      text: "Güneş panelleri elektrik ihtiyacını karşılayarak enerji maliyetlerini düşürür.",
    },
    {
      id: 48,
      text: "LED ampuller az enerji tüketip daha uzun ömür sağlar, atık miktarını azaltır.",
    },
  ];

  const [random, setRandom] = useState(
    Math.floor(Math.random() * sustainabilityTips.length)
  );

  const [refreshing, setRefreshing] = useState(false);

  const [data, setData] = useState(null);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRandom(Math.floor(Math.random() * 10));
      setRefreshing(false);
    }, 1000);
  }, []);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts/1")
      .then((response) => {
        setData(response.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Navbar />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, padding: 16, gap: 8 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <TouchableOpacity onPress={() => navigation.navigate("survey")}>
          <LinearGradient
            colors={["#00a63e", "#006045"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              padding: 16,
              borderRadius: 8,
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
            }}
          >
            <View
              style={{
                width: 48,
                overflow: "hidden",
                alignItems: "center",
              }}
            >
              <FontAwesome6 name="clipboard-question" size={48} color="white" />
            </View>
            <View style={{ maxWidth: "70%" }}>
              <Text
                style={{
                  color: "white",
                  fontSize: 22,
                  fontWeight: "bold",
                }}
              >
                {t("mainpage.surveyQuestions")}
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: 16,
                }}
              >
                {t("mainpage.surveyQuestionsDescription")}
              </Text>
            </View>
            <Entypo
              name="chevron-small-right"
              style={{
                marginLeft: "auto",
              }}
              size={32}
              color="white"
            />
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("reduce-carbon")}>
          <LinearGradient
            colors={["#00a63e", "#006045"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              padding: 16,
              borderRadius: 8,
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
            }}
          >
            <View
              style={{
                width: 48,
                overflow: "hidden",
                alignItems: "center",
              }}
            >
              <Foundation name="foot" size={48} color="white" />
            </View>
            <View style={{ maxWidth: "70%" }}>
              <Text
                style={{
                  color: "white",
                  fontSize: 22,
                  fontWeight: "bold",
                }}
              >
                {t("mainpage.reduceCarbonFootprint")}
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: 16,
                }}
              >
                {t("mainpage.reduceCarbonFootprintDescription")}
              </Text>
            </View>
            <Entypo
              name="chevron-small-right"
              style={{
                marginLeft: "auto",
              }}
              size={32}
              color="white"
            />
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate("calculate")}>
          <LinearGradient
            colors={["#00a63e", "#006045"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              padding: 16,
              borderRadius: 8,
              flexDirection: "row",
              alignItems: "center",
              gap: 16,
            }}
          >
            <View
              style={{
                width: 48,
                overflow: "hidden",
                alignItems: "center",
              }}
            >
              <MaterialIcons name="calculate" size={48} color="white" />
            </View>
            <View style={{ maxWidth: "70%" }}>
              <Text
                style={{
                  color: "white",
                  fontSize: 22,
                  fontWeight: "bold",
                }}
              >
                {t("mainpage.calculateCarbonFootprint")}
              </Text>
              <Text
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: 16,
                }}
              >
                {t("mainpage.calculateCarbonFootprintDescription")}
              </Text>
            </View>
            <Entypo
              name="chevron-small-right"
              style={{
                marginLeft: "auto",
              }}
              size={32}
              color="white"
            />
          </LinearGradient>
        </TouchableOpacity>
        <LinearGradient
          colors={["rgba(0, 166, 62,0.1)", "rgba(0, 96, 69,0.1)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "rgba(0, 166, 62,0.2)",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              padding: 12,
              backgroundColor: "rgba(0, 166, 62,0.2)",
            }}
          >
            <Entypo name="info-with-circle" size={24} color="#016630" />
            <Text
              style={{ color: "#016630", fontSize: 16, fontWeight: "bold" }}
            >
              {t("mainpage.recommendations")}
            </Text>
          </View>
          <View
            style={{
              padding: 12,
            }}
          >
            <Text
              style={{ color: "#71717b", fontSize: 16, fontWeight: "bold" }}
            >
              {sustainabilityTips[random].text}
            </Text>
          </View>
        </LinearGradient>
      </ScrollView>
      <StatusBar barStyle="auto" />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default Main;
