export type RankingClassifyType = {
  id?: number;
  name?: string;
  desc?: string;
  revenueFrom?: string;
  revenueTo?: string;
  point_amount?: string;
  relagatedRevenue?: number;
  rankingRule?: string;
  status?: string;
  up_ranked_point?: string;
  price?: string;
};

export type RankingClassifyTable = {
  id?: string;
  name?: string;
  desc?: string;
  revenueFrom?: string;
  revenueTo?: string;
  point_amount?: string;
  price?: string;
  status?: string;
  rankingRule?: string;
  up_ranked_point?: string;
};

export type RankingClassifyRequest = {
  id?: string;
  name?: string;
  descriptions?: string;
  revenue_from?: number;
  revenue_to?: number;
  point_amount?: number;
  price?: number;
  status?: string;
  ranking_rule?: CharterRespond;
  up_ranked_point?: number;
};

export type CharterTableType = {
  id?: string;
  name: string;
  desc: string;
  month: number;
  status: string;
};

export type CharterRespond = {
  id?: string;
  name?: string;
  description?: string;
  duration_in_months?: number;
  status?: string;
};
