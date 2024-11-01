import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import mahaiIcon from "/assets/images/mahaiIcon.svg";

export const useNotifyManualAdd = () => {
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
      title: "Your Order was picked up 😘 ",
      areaApply: [],
      categoryChild: [],
      summaryContent:
        "We wish you a lot of fun with your order!\n" +
        "Were you satisfied? Feel free to leave us a review. \n" +
        "Thank you 💖💖 ",
      notifyContent:
        "We wish you a lot of fun with your order!\n" +
        "Were you satisfied? Feel free to leave us a review.\n" +
        " Pls..........................................\n" +
        "Thank you 💖💖 ",
      status: "",
      imageIcon: mahaiIcon,
      scheduleSendNotify: [
        {
          dateSend: null,
          timeSend: null,
        },
      ],
    },
  });

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = (data) => {
    console.log(data);
  };

  return {
    methods,
    handleBack,
    onSubmit,
  };
};
