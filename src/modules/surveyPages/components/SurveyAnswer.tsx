import { InputAnswer, SurveyItem } from "./Survey.styles"

const SurveyAnswer = ({ valueAnswer, onAnswer }) => {
  return (
    <SurveyItem>
      <InputAnswer
        value={valueAnswer}
        onChange={onAnswer}
        id="filled-basic"
        variant="filled"
      />
    </SurveyItem>
  )
}

export default SurveyAnswer
