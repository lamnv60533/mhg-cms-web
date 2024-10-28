export type APIErrorProps = {
  response: {
    data: {
      message: string;
    };
  };
  message?: string;
};

export type APIErrorResProps = {
  message: string;
};
