import { Text, TouchableOpacity, View } from "react-native";
import Question from "./Question";
import AntDesign from "@expo/vector-icons/AntDesign";
import { createCarbon } from "../api/carbonService";

const QuestionContainer = ({
  questions,
  questionNumber,
  updateAnswer,
  nextQuestion,
  previousQuestion,
  answers,
  nextQuestionAnswer,
}) => {
  const isLast = questionNumber === questions.length - 1;

  const calculateResult = async () => {
    const result = {};
    answers.forEach((answer, index) => {
      result[`q${index + 1}`] = answer ?? 0;
    });
    const resp = await createCarbon(result);
    navigation.navigate("Main");
  };

  return (
    <View style={{ flex: 1 }}>
      <Question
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
            disabled={answers[questions.length - 1] === null}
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

export default QuestionContainer;
