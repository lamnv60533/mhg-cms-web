import { FormattedMessage, injectIntl } from "react-intl";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Box } from '@mui/material';

interface InjectMassageProps {
  onBack?: () => void;
  [key: string]: any;
}

const InjectMassage = (props: InjectMassageProps) => {
  const { onBack, ...rest } = props;

  return (
    <Box display="flex" alignItems="center">
      {onBack && (
        <ArrowBackIcon
          onClick={onBack}
          style={{ cursor: 'pointer', marginRight: '8px' }}
        />
      )}
      <FormattedMessage {...rest} />
    </Box>
  );
};

export default InjectMassage;