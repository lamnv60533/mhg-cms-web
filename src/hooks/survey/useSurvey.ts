import { SelectChangeEvent } from "@mui/material"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import { v4 as uuidv4 } from "uuid"
import { defaultSurveyInfo } from "../../utils/constant"

interface Answer {
  title: string
}

interface Survey {
  id: string
  question: string
  type: string
  isRequired: boolean
  isOther?: boolean
  answers: Answer[]
}

const answerTemplate: Answer = {
  title: "",
}

const surveyTemplate: Omit<Survey, "id"> = {
  question: "Câu hỏi 1",
  type: "checkbox",
  isRequired: true,
  isOther: false,
  answers: [{ ...answerTemplate }],
}

const useSurvey = ({ defaultValues = defaultSurveyInfo }) => {
  const [surveyData, setSurveyData] = useState<Survey[]>([
    { ...surveyTemplate, id: uuidv4() },
  ])
  const navigate = useNavigate()
  const methods = useForm({
    defaultValues,
  })

  console.log({ defaultValues })

  const handleBack = () => {
    navigate("/survey-info", { replace: true })
  }

  const updateSurvey = (id: string, updateFn: (survey: Survey) => Survey) => {
    setSurveyData((prev) =>
      prev.map((survey) => (survey.id === id ? updateFn(survey) : survey))
    )
  }

  const handleChangeType = (event: SelectChangeEvent<string>, id: string) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      type: event.target.value as string,
      isOther: false,
      answers:
        event.target.value === "input" ? [answerTemplate] : [...survey.answers],
    }))
  }

  const handleAddQuestion = (index: number) => {
    setSurveyData((prev) => {
      const newSurvey = { ...surveyTemplate, id: uuidv4() }
      const updatedSurveyData = [...prev]
      updatedSurveyData.splice(index + 1, 0, newSurvey)
      return updatedSurveyData
    })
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

  const handleCopyQuestion = (id: string, index: number) => {
    const survey = surveyData.find((survey) => survey.id === id)
    if (survey) {
      setSurveyData((prev) => {
        const newSurvey = { ...survey, id: uuidv4() }
        const updatedSurveyData = [...prev]
        updatedSurveyData.splice(index + 1, 0, newSurvey)
        return updatedSurveyData
      })
    }
  }

  const handleRequired = ({ id, value }: { id: string; value: boolean }) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      isRequired: value,
    }))
  }

  const handleAddAnswer = (id: string) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      answers: [...survey.answers, { ...answerTemplate }],
    }))
  }

  const handleUpdateOtherAnswer = (id: string, value = true) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      isOther: value,
    }))
  }

  const handleChangeAnswer = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: string,
    answerId: number
  ) => {
    const { value } = event.target
    updateSurvey(id, (survey) => ({
      ...survey,
      answers: survey.answers.map((answer, index) =>
        index === answerId ? { ...answer, title: value } : answer
      ),
    }))
  }

  const handleDeleteAnswer = (id: string, answerId: number) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      answers: survey.answers.filter((_, index) => index !== answerId),
    }))
  }

  const handleSubmit = (data) => {
    const totalData = {
      ...data,
      name: data.name,
      imagesLink: [
        "https://example.com/image1.jpg",
        "https://example.com/image2.jpg",
      ],
      videosLink: ["https://example.com/video1.mp4"],
      descriptions: data.describe,
      note: data.note,
      status: data.status,
      questionIds: surveyData.map((survey) => {
        const answers = [...survey.answers.map((answer) => answer.title)]
        if (survey.isOther) {
          answers.push("khác")
        }
        return {
          name: survey.question,
          type: survey.type,
          answers: answers,
          is_required: survey.isRequired,
          correct_answer: "",
          point: 0,
        }
      }),
    }
    console.log({ totalData })
  }

  return {
    methods,
    handleBack,
    surveyData,
    setSurveyData,
    handleChangeType,
    handleAddQuestion,
    handleAddAnswer,
    handleUpdateOtherAnswer,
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
