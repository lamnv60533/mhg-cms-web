import ListEmptyResult from "@crema/components/AppList/ListEmptyResult";
import useCampaignAttempts from "@crema/hooks/campaign/useCampaignAttempts";
import { CampaignAttemptItem } from "@csm/constants/AppInterfaces";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import RefreshIcon from "@mui/icons-material/Refresh";
import {
  Box,
  Card,
  CircularProgress,
  Collapse,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import moment from "moment";
import { useState } from "react";

interface CampaignStatisticsTabProps {
  campaignId: string;
}

const AttemptRow = ({ item }: { item: CampaignAttemptItem }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <TableRow sx={{ "& > *": { borderBottom: "unset" } }}>
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell>{item.user_name}</TableCell>
        <TableCell>{item.user_telephone}</TableCell>
        <TableCell>
          {item.attempt_type === "survey" ? "Khảo sát" : item.attempt_type}
        </TableCell>
        <TableCell>
          {moment(item.attempt_date).format("DD/MM/YYYY HH:mm")}
        </TableCell>
        <TableCell>{item.points_earned ?? "-"}</TableCell>
        <TableCell>{item.answers?.length ?? 0}</TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={7}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 2 }}>
              <Typography variant="subtitle2" gutterBottom component="div">
                Chi tiết câu trả lời
              </Typography>
              <Table size="small" aria-label="answers">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: "bold" }}>Câu hỏi</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>Trả lời</TableCell>
                    <TableCell sx={{ fontWeight: "bold" }}>
                      Đáp án đúng
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {item.answers?.map((answer) => (
                    <TableRow key={answer.id}>
                      <TableCell>{answer.name}</TableCell>
                      <TableCell>{answer.answers?.join(", ")}</TableCell>
                      <TableCell>
                        {answer.correct_answers?.length > 0
                          ? answer.correct_answers.join(", ")
                          : "-"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
};

const CampaignStatisticsTab = ({ campaignId }: CampaignStatisticsTabProps) => {
  const { loading, data, refetch } = useCampaignAttempts(campaignId);

  return (
    <Card
      sx={{
        padding: 3,
        borderRadius: "0 12px 12px 12px",
        border: "1px solid var(--border-color)",
        minHeight: 200
      }}
    >
      {loading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight={200}
        >
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Typography variant="h4">
              Thống kê tham gia: {data?.campaign_name ?? ""}
            </Typography>
            <Box display="flex" alignItems="center" gap={2}>
              <Typography variant="body2" color="text.secondary">
                Tổng số: {data?.total ?? 0} lượt
              </Typography>
              <IconButton onClick={refetch} size="small" title="Làm mới">
                <RefreshIcon />
              </IconButton>
            </Box>
          </Box>

          {data?.items?.length ? (
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "var(--bg-color5)" }}>
                  <TableCell width={50} />
                  <TableCell sx={{ fontWeight: "bold" }}>
                    Tên người dùng
                  </TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>
                    Số điện thoại
                  </TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Loại</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>
                    Ngày tham gia
                  </TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>Điểm</TableCell>
                  <TableCell sx={{ fontWeight: "bold" }}>
                    Số câu trả lời
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.items.map((item, index) => (
                  <AttemptRow
                    key={`${item.survey_result_id}-${index}`}
                    item={item}
                  />
                ))}
              </TableBody>
            </Table>
          ) : (
            <ListEmptyResult loading={loading} />
          )}
        </>
      )}
    </Card>
  );
};

export default CampaignStatisticsTab;
