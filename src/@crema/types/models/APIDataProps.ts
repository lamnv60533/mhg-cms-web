export type APIErrorProps = {
  request: any;
  config: any;
  response: {
    status: number;
    data: {
      message: string;
    };
  };
  message?: string;
};

export type APIErrorResProps = {
  message: string;
};
