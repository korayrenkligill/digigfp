import React, { useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import Navbar from "../components/Navbar";
import QuestionContainer from "../components/QuestionContainer";
import { createCarbon } from "../api/carbonService";

// Her seçenek doğrudan puan içeriyor
const questions = [
  {
    question: "Ne sıklıkta et yersiniz?",
    options: [
      { label: "Hiç", point: 1 },
      { label: "Ayda bir kez", point: 2 },
      { label: "Haftada bir kez", point: 3 },
      { label: "Haftada birkaç kez", point: 4 },
      { label: "Her gün", point: 5 },
      { label: "Her öğün", point: 6 },
    ],
  },
  {
    question:
      "İşlenmiş, paketlenmiş ya da ithal edilmiş ürünleri ne kadar tüketirsiniz?",
    options: [
      { label: "Fazlasıyla", point: 5 },
      { label: "3/4 oranında", point: 4 },
      { label: "1/2 oranında", point: 3 },
      { label: "1/4 oranında", point: 2 },
      { label: "Neredeyse hiç", point: 1 },
    ],
  },
  {
    question: "Evinizde elektrik var mı?",
    options: [
      { label: "Hayır", point: 0 },
      { label: "Güneş paneli", point: 4 },
      { label: "Evet", point: 8 },
    ],
  },
  {
    question:
      "Yaşadığınız yerdeki diğer insanlara kıyasla ne kadar atık üretiyorsunuz?",
    options: [
      { label: "Daha az", point: 3 },
      { label: "Aynı", point: 10 },
      { label: "Daha fazla", point: 30 },
    ],
  },
  {
    question: "Evinizde kaç kişi yaşıyor?",
    options: [
      { label: "1 kişi", point: 50 },
      { label: "2 kişi", point: 25 },
      { label: "3-4 kişi", point: 6 },
      { label: "5-6 kişi", point: 4 },
      { label: "7+ kişi", point: 2 },
    ],
  },
  {
    question: "Ne tür bir evde oturuyorsunuz?",
    options: [
      { label: "Müstakil ev", point: 10 },
      { label: "Yarı müstakil ev", point: 5 },
      { label: "Apartman dairesi", point: 4 },
      { label: "Yeşil ev", point: 0 },
    ],
  },
  {
    question: "Ne sıklıkta toplu taşıma kullanıyorsunuz?",
    options: [
      { label: "Her gün", point: 20 },
      { label: "Haftanın çoğu günü", point: 10 },
      { label: "Haftada bir ya da iki kez", point: 6 },
      { label: "Haftada bir", point: 3 },
      { label: "Hiç", point: 0 },
    ],
  },
  {
    question: "Araçla ne sıklıkta seyahat edersiniz?",
    options: [
      { label: "Her gün", point: 80 },
      { label: "Haftanın çoğu günü", point: 40 },
      { label: "Haftada bir ya da iki kez", point: 20 },
      { label: "Haftada bir kez", point: 10 },
      { label: "Hiç", point: 0 },
    ],
  },
  {
    question: "Ne sıklıkta bisiklete biniyor veya yürüyorsunuz?",
    options: [
      { label: "Çoğu zaman", point: 0 },
      { label: "Arada bir", point: 2 },
      { label: "Çok nadir", point: 4 },
    ],
  },
  {
    question: "Bu yıl kaç saat uçtunuz?",
    options: [
      { label: "Hiç", point: 0 },
      { label: "3 saat", point: 5 },
      { label: "10 saat", point: 10 },
      { label: "25 saat", point: 30 },
      { label: "100 saat ve daha fazla", point: 60 },
    ],
  },
  {
    question: "Odadan ayrıldığınızda ışıkları kapatır mısınız?",
    options: [
      { label: "Evet", point: 0 },
      { label: "Hayır", point: 6 },
    ],
  },
  {
    question: "Kullanım sonrası şarj aletini/fişi çeker misiniz?",
    options: [
      { label: "Evet", point: 0 },
      { label: "Hayır", point: 2 },
    ],
  },
  {
    question: "Kıyafetlerinizi nasıl kurutursunuz?",
    options: [
      { label: "Asarak", point: 0 },
      { label: "Kurutma makinesinde", point: 40 },
    ],
  },
  {
    question: "İzlemediğinizde televizyonu kapatır mısınız?",
    options: [
      { label: "Evet", point: 0 },
      { label: "Hayır", point: 10 },
    ],
  },
  {
    question: "Okula nasıl gidiyorsunuz?",
    options: [
      { label: "Kendi arabamla", point: 30 },
      { label: "Toplu taşıma", point: 20 },
      { label: "Elektrikli scooter ile", point: 8 },
      { label: "Yürüyerek", point: 0 },
      { label: "Bisiklet ile", point: 0 },
    ],
  },
  {
    question: "Aşağıdakilerden hangilerini geri dönüştürüyorsunuz?",
    options: [
      { label: "Dergi", point: -5 },
      { label: "Gazete", point: -10 },
      { label: "Cam", point: -8 },
      { label: "Plastik", point: -8 },
      { label: "Alüminyum ve çelik kavanozlar", point: -15 },
    ],
  },
  {
    question: "Aylık elektrik faturanız ne kadar?",
    options: [
      { label: "0-100 TL", point: 4 },
      { label: "101-200 TL", point: 8 },
      { label: "201-300 TL", point: 12 },
      { label: "300 TL’den fazla", point: 20 },
    ],
  },
  {
    question: "Aylık doğalgaz/ısınma faturanız ne kadar?",
    options: [
      { label: "0-500 TL", point: 4 },
      { label: "501-750 TL", point: 8 },
      { label: "751-1250 TL", point: 12 },
      { label: "1250 TL’den fazla", point: 20 },
    ],
  },
  {
    question: "Aylık su faturanız ne kadar?",
    options: [
      { label: "0-75 TL", point: 4 },
      { label: "76-125 TL", point: 8 },
      { label: "126-175 TL", point: 12 },
      { label: "175 TL’den fazla", point: 20 },
    ],
  },
  {
    question: "Aylık kaç sayfa çıktı alırsınız?",
    options: [
      { label: "0-10 sayfa", point: 2 },
      { label: "11-30 sayfa", point: 4 },
      { label: "31-50 sayfa", point: 6 },
      { label: "50 sayfadan fazla", point: 10 },
    ],
  },
];

const CalculatePage = () => {
  const [questionNumber, setQuestionNumber] = useState(0);
  const [answers, setAnswers] = useState(Array(20).fill(null));

  const updateAnswer = (questionIndex, selectedPoint) => {
    setAnswers((prevAnswers) => {
      const newAnswers = [...prevAnswers];
      newAnswers[questionIndex] = selectedPoint;
      return newAnswers;
    });
  };

  const nextQuestion = () => {
    if (
      questionNumber < questions.length - 1 &&
      typeof answers[questionNumber] === "number"
    ) {
      setQuestionNumber(questionNumber + 1);
    }
  };

  const previousQuestion = () => {
    if (questionNumber > 0) {
      setQuestionNumber(questionNumber - 1);
    }
  };

  const calculateResult = async () => {
    const result = {};
    answers.forEach((answer, index) => {
      result[`q${index + 1}`] = answer ?? 0;
    });
    const resp = await createCarbon(result);
    console.log(resp.data);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Navbar back />
      <View style={{ flex: 1, padding: 16, gap: 8 }}>
        <QuestionContainer
          questions={questions}
          questionNumber={questionNumber}
          updateAnswer={updateAnswer}
          answers={answers}
          previousQuestion={previousQuestion}
          nextQuestion={nextQuestion}
          nextQuestionAnswer={() => setQuestionNumber((prev) => prev + 1)}
        />

        {questionNumber === questions.length - 1 && (
          <TouchableOpacity
            onPress={calculateResult}
            style={{
              marginTop: 24,
              backgroundColor: "black",
              padding: 16,
              borderRadius: 8,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>
              Sonucu Gönder
            </Text>
          </TouchableOpacity>
        )}
      </View>
      <StatusBar barStyle="auto" />
    </SafeAreaView>
  );
};

export default CalculatePage;
