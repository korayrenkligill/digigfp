import { Text, TouchableOpacity, View } from "react-native";
import Question from "./Question";
import AntDesign from "@expo/vector-icons/AntDesign";
import { createCarbon } from "../api/carbonService";
import QuestionSurvey from "./QuestionSurvey";
import { useAtom } from "jotai";
import { authAtom } from "../App";
import { addPoint, getToken, profile } from "../api/authService";
import { useNavigation } from "@react-navigation/native";

const QuestionContainerSurvey = ({
  questions,
  questionNumber,
  updateAnswer,
  nextQuestion,
  previousQuestion,
  answers,
  nextQuestionAnswer,
}) => {
  const [auth, setAuth] = useAtom(authAtom);
  const isLast = questionNumber === questions.length - 1;
  const navigation = useNavigation();

  const checkUser = async () => {
    const token = await getToken();
    if (token) {
      await profile()
        .then((res) => {
          setAuth(res.data);
        })
        .catch((err) => console.log(err));
    }
  };

  const calculateResult = async () => {
    let correctCount = 0;

    questions.forEach((question, index) => {
      const userAnswer = answers[index];
      if (
        userAnswer &&
        typeof userAnswer.answerIndex === "number" &&
        userAnswer.answerIndex === question.correctIndex
      ) {
        correctCount += 1;
      }
    });

    const score = correctCount * 5;
    if (auth && auth._id) {
      await addPoint(auth._id, score);
    }
    checkUser();
    navigation.navigate("Main");
  };

  return (
    <View style={{ flex: 1 }}>
      <QuestionSurvey
        questions={questions}
        question={questions[questionNumber]}
        index={questionNumber}
        updateAnswer={updateAnswer}
        answers={answers}
        nextQuestion={nextQuestionAnswer}
      />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "auto",
        }}
      >
        <TouchableOpacity
          style={{
            pointerEvents: questionNumber === 0 ? "none" : "auto",
            padding: 8,
            opacity: questionNumber === 0 ? 0.2 : 1,
          }}
          onPress={previousQuestion}
        >
          <AntDesign name="left" size={24} color="black" />
        </TouchableOpacity>

        <Text style={{ fontWeight: "bold", fontSize: 20 }}>
          {questionNumber + 1} / {questions.length}
        </Text>

        {!isLast ? (
          <TouchableOpacity
            onPress={nextQuestion}
            style={{
              pointerEvents:
                questionNumber === questions.length - 1 ? "none" : "auto",
              padding: 8,
              opacity: questionNumber === questions.length - 1 ? 0.2 : 1,
            }}
          >
            <AntDesign name="right" size={24} color="black" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={calculateResult}
            disabled={answers[questions.length - 1]?.answerIndex === undefined}
            style={{
              padding: 8,
              backgroundColor: "#00c950",
              borderRadius: 8,
              marginLeft: 12,
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold" }}>Gönder</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default QuestionContainerSurvey;
