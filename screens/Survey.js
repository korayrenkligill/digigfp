import React, { useEffect, useState } from "react";
import { SafeAreaView, StatusBar, View } from "react-native";
import Navbar from "../components/Navbar";
import QuestionContainer from "../components/QuestionContainer";
import QuestionContainerSurvey from "../components/QuestionContainerSurvey";

const questions = [
  {
    question: "Standart bir e-posta yaklaşık kaç CO2 emisyonuna sahiptir?",
    options: ["Hiç", "1 kilo", "4 gram"],
    correctIndex: 2,
  },
  {
    question:
      "Mail gönderirken ek göndermek yerine dosya aktarım sitelerinin kullanımını artırmak karbon ayak izi üzerindeki etkisi nedir?",
    options: ["Azaltır", "Arttırır", "Değiştirmez"],
    correctIndex: 0,
  },
  {
    question:
      "Bahçe sulama işlemi için hangi yöntem daha sürdürülebilir bir seçenektir?",
    options: [
      "Otomatik sulama sistemleri kullanmak",
      "Yağmur suyu toplamak",
      "Geleneksel hortum kullanmak",
    ],
    correctIndex: 1,
  },
  {
    question:
      "Su israfını önlemek için aşağıdaki etkinliklerden hangisi daha etkilidir?",
    options: [
      "Lavaboyu doldurarak çamaşır yıkamak",
      "Musluk açıkken bulaşık yıkamak",
      "Tam dolu bulaşık makinesi kullanmak",
    ],
    correctIndex: 2,
  },
  {
    question:
      "Evde kağıt tüketimini azaltmak için hangi davranış daha etkilidir?",
    options: [
      "Kağıt ürünlerini sık kullanmak",
      "Dijital ortamda not almak",
      "Her defasında yeni kağıt almak",
    ],
    correctIndex: 1,
  },
  {
    question:
      "Bir etkinliğe katılırken tek kullanımlık plastik ürünler yerine hangi seçenek daha sürdürülebilirdir?",
    options: [
      "Plastik tabak/çatal kullanmak",
      "Taşınabilir şişe ve kap getirmek",
      "Herkesin kullandığı plastik ürünler",
    ],
    correctIndex: 1,
  },
  {
    question:
      "Karbon ayak izinizi azaltmak için hangi davranış daha etkilidir?",
    options: ["Özel araç kullanmak", "Toplu taşıma", "Uçak kullanmak"],
    correctIndex: 1,
  },
  {
    question:
      "Çevre dostu ürünleri desteklemek için hangi etiketlere dikkat etmeliyiz?",
    options: [
      "Geri dönüştürülebilir",
      "Enerji tasarrufu sağlayan",
      "Sürdürülebilirlik ve organik",
    ],
    correctIndex: 2,
  },
  {
    question:
      "Evde yiyecek atıklarını azaltmak için hangi davranış daha etkilidir?",
    options: ["Artıkları çöpe atmak", "Kompost yapmak", "Dondurarak saklamak"],
    correctIndex: 1,
  },
  {
    question:
      "Elektronik cihazları sürdürülebilir kullanmak için hangi davranış etkilidir?",
    options: [
      "Eski cihazları çöpe atmak",
      "Geri dönüşüm tesisine vermek",
      "Yeni cihazlar almak",
    ],
    correctIndex: 1,
  },
  {
    question:
      "Ambalajlı ürünler yerine ambalajsız ürünleri tercih etmek ne sağlar?",
    options: ["Ambalajlı almak", "Ambalajsız almak", "İkisini de almak"],
    correctIndex: 1,
  },
  {
    question: "Evde enerji tasarrufu için hangisi daha sürdürülebilirdir?",
    options: [
      "Klima ile ısınmak",
      "Doğal ışık kullanmak",
      "Elektrikli ısıtıcı kullanmak",
    ],
    correctIndex: 1,
  },
  {
    question: "Gıda israfını önlemek için hangisi daha etkilidir?",
    options: [
      "Bozulmuş gıdaları atmak",
      "SKT'ye dikkat etmek",
      "Artan yemeği tekrar ısıtmak",
    ],
    correctIndex: 1,
  },
  {
    question: "Bahçe sulama için hangi su kaynağı daha sürdürülebilirdir?",
    options: ["Şehir suyu", "Yağmur suyu", "Mineralli şişe suyu"],
    correctIndex: 1,
  },
  {
    question: "Plastik dönüşümüne katkı için hangisi daha etkilidir?",
    options: [
      "Çöpe atmak",
      "Geri dönüşüm kutusuna koymak",
      "Tekrar kullanıp şekillendirmek",
    ],
    correctIndex: 2,
  },
  {
    question:
      "Karbon ayak izini azaltmak için hangi yakıt tercihi daha iyidir?",
    options: ["Dizel", "Benzin", "Elektrikli araç"],
    correctIndex: 2,
  },
  {
    question: "Araç kullanırken hangi sürüş tarzı karbon ayak izini azaltır?",
    options: ["Agresif sürüş", "Orta hızda sürüş", "Yavaş ve dikkatli sürüş"],
    correctIndex: 1,
  },
  {
    question: "Şehir içi ulaşımda hangi seçenek daha sürdürülebilirdir?",
    options: ["Özel araç", "Bisiklet", "Otobüs"],
    correctIndex: 1,
  },
  {
    question:
      "Tek kullanımlık plastikleri azaltmak için hangisi daha sürdürülebilirdir?",
    options: ["Plastik şişe", "Metal şişe", "Cam şişe"],
    correctIndex: 1,
  },
  {
    question:
      "Kağıt tüketimini azaltmak için hangi peçete türü daha sürdürülebilirdir?",
    options: ["Kağıt peçete", "Bez peçete", "Hiç kullanmamak"],
    correctIndex: 1,
  },
  {
    question:
      "Beslenmede çevresel etkileri azaltmak için hangisi daha sürdürülebilirdir?",
    options: [
      "Her öğün et yemek",
      "Et tüketimini azaltmak",
      "Sadece takviye almak",
    ],
    correctIndex: 1,
  },
  {
    question: "Enerji tasarrufu için hangi cihazları tamamen kapatmak gerekir?",
    options: [
      "Bilgisayar ve televizyon",
      "Buzdolabı ve fırın",
      "Işıklar ve şarj cihazları",
    ],
    correctIndex: 0,
  },
  {
    question: "Isı yalıtımı için en etkili malzeme hangisidir?",
    options: ["Ahşap", "Cam yünü", "Tuğla"],
    correctIndex: 1,
  },
  {
    question:
      "Su ısıtıcısının enerji tüketimini azaltmak için ne yapılmalıdır?",
    options: [
      "Sıcak suyu sınırlamak",
      "Daha düşük sıcaklığa ayarlamak",
      "Sürekli açık bırakmak",
    ],
    correctIndex: 1,
  },
  {
    question: "Güneş panelleri evde enerji tasarrufu için ne sağlar?",
    options: [
      "Faturaları sıfırlar",
      "Enerji maliyetini azaltır",
      "Tasarruf sağlamaz",
    ],
    correctIndex: 1,
  },
  {
    question: "Hangi tür ampuller enerji verimliliği açısından en iyisidir?",
    options: ["Floresan", "Akkor ampul", "LED ampul"],
    correctIndex: 2,
  },
];

const Survey = () => {
  const [questionNumber, setQuestionNumber] = useState(0);
  const [answers, setAnswers] = useState([]); // Yeni yapı

  const updateAnswer = (questionIndex, answerObj) => {
    const newAnswer = {
      questionIndex,
      question: questions[questionIndex].question,
      answerIndex: answerObj.answerIndex,
      answer: answerObj.answer,
    };

    setAnswers((prevAnswers) => {
      const updatedAnswers = [...prevAnswers];
      updatedAnswers[questionIndex] = newAnswer;
      return updatedAnswers;
    });
  };

  const nextQuestion = () => {
    if (
      questionNumber < questions.length - 1 &&
      answers[questionNumber]?.answerIndex !== undefined
    ) {
      setQuestionNumber(questionNumber + 1);
    }
  };

  const nextQuestionAnswer = () => {
    if (questionNumber < questions.length - 1) {
      setQuestionNumber(questionNumber + 1);
    }
  };

  const previousQuestion = () => {
    if (questionNumber > 0) {
      setQuestionNumber(questionNumber - 1);
    }
  };

  useEffect(() => {
    console.log("answers:", answers);
  }, [answers]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Navbar back />
      <View style={{ flex: 1, padding: 16, gap: 8 }}>
        <QuestionContainerSurvey
          questions={questions}
          questionNumber={questionNumber}
          answers={answers}
          updateAnswer={updateAnswer}
          nextQuestion={nextQuestion}
          nextQuestionAnswer={nextQuestionAnswer}
          previousQuestion={previousQuestion}
        />
      </View>
      <StatusBar barStyle="auto" />
    </SafeAreaView>
  );
};

export default Survey;
