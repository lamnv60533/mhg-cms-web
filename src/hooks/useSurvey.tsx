import { SelectChangeEvent } from "@mui/material"
import { useState } from "react"
import { v4 as uuidv4 } from "uuid"

interface Answer {
  title: string
  checked: boolean
}

interface Survey {
  id: string
  question: string
  type: string
  required: boolean
  input?: string
  answers: Answer[]
}

const answerTemplate: Answer = {
  title: "Đáp án 1",
  checked: false,
}

const surveyTemplate: Omit<Survey, "id"> = {
  question: "Câu hỏi 1",
  type: "checkbox",
  required: false,
  answers: [{ ...answerTemplate }],
  input: "",
}

const useSurvey = () => {
  const [surveyData, setSurveyData] = useState<Survey[]>([
    { ...surveyTemplate, id: uuidv4() },
  ])

  const updateSurvey = (id: string, updateFn: (survey: Survey) => Survey) => {
    setSurveyData((prev) =>
      prev.map((survey) => (survey.id === id ? updateFn(survey) : survey))
    )
  }

  const handleChange = (event: SelectChangeEvent<string>, id: string) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      type: event.target.value as string,
    }))
  }

  const handleAddQuestion = () => {
    setSurveyData((prev) => [...prev, { ...surveyTemplate, id: uuidv4() }])
  }

  const handleAddAnswer = (id: string) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      answers: [...survey.answers, { ...answerTemplate }],
    }))
  }

  const handleChangeAnswer = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: string,
    answerId: number
  ) => {
    const { value } = event.target
    updateSurvey(id, (survey) => {
      if (survey.type === "input") {
        return {
          ...survey,
          input: value,
        }
      }
      return {
        ...survey,
        answers: survey.answers.map((answer, index) =>
          index === answerId ? { ...answer, title: value } : answer
        ),
      }
    })
  }

  const handleDeleteAnswer = (id: string, answerId: number) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      answers: survey.answers.filter((_, index) => index !== answerId),
    }))
  }

  const handleChangeQuestion = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: string
  ) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      question: event.target.value,
    }))
  }

  const handleDeleteQuestion = (id: string) => {
    setSurveyData((prev) => prev.filter((survey) => survey.id !== id))
  }

  const handleCopyQuestion = (id: string) => {
    const survey = surveyData.find((survey) => survey.id === id)
    if (survey) {
      setSurveyData((prev) => [...prev, { ...survey, id: uuidv4() }])
    }
  }

  const handleRequired = ({ id, value }: { id: string; value: boolean }) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      required: value,
    }))
  }

  const handleSubmit = () => {
    console.log(surveyData)
  }

  return {
    surveyData,
    setSurveyData,
    handleChange,
    handleAddQuestion,
    handleAddAnswer,
    handleChangeAnswer,
    handleChangeQuestion,
    handleSubmit,
    handleDeleteAnswer,
    handleRequired,
    handleDeleteQuestion,
    handleCopyQuestion,
  }
}

export default useSurvey
