import { InputAnswer, SurveyItem } from "./Survey.styles"

const SurveyAnswer = () => {
  return (
    <SurveyItem>
      <InputAnswer
        variant="filled"
        disabled={true}
        placeholder="Văn bản câu trả lời ngắn"
      />
    </SurveyItem>
  )
}

export default SurveyAnswer
