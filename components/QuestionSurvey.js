import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useLanguage } from "../context/LanguageContext";

const QuestionSurvey = ({
  questions,
  question,
  index,
  updateAnswer,
  answers,
  nextQuestion,
}) => {
  const { t } = useLanguage();
  return (
    <View style={{ flex: 1 }}>
      <ScrollView>
        <View
          style={{
            backgroundColor: "rgba(0, 201, 80,.1)",
            borderRadius: 8,
            overflow: "hidden",
          }}
        >
          <View
            style={{
              marginBottom: 8,
              padding: 16,
              backgroundColor: "rgba(0, 201, 80,1)",
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 20 }}>
              {t("question.question")} {index + 1}
            </Text>
          </View>
          <View style={{ padding: 16 }}>
            <Text style={{ color: "#27272a", fontSize: 20 }}>
              {question.question}
            </Text>
          </View>
        </View>

        <View style={{ marginTop: 12, gap: 12 }}>
          {question.options.map((option, j) => {
            const isSelected = answers[index]?.answerIndex === j;
            return (
              <TouchableOpacity
                key={j}
                style={{
                  backgroundColor: isSelected
                    ? "rgba(0, 201, 80,1)"
                    : "rgba(0, 0, 0,.1)",
                  padding: 16,
                  borderRadius: 8,
                }}
                onPress={() => {
                  updateAnswer(index, {
                    answerIndex: j,
                    answer: question.options[j],
                  });
                  if (index < questions.length - 1) {
                    nextQuestion();
                  }
                }}
              >
                <Text
                  style={{
                    color: isSelected ? "white" : "#27272a",
                    fontSize: 16,
                  }}
                >
                  {String.fromCharCode(65 + j)} ) {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default QuestionSurvey;
