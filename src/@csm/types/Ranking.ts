export type RankingClassifyType = {
  id?: number;
  name?: string;
  desc?: string;
  revenueFrom?: string;
  revenueTo?: string;
  discount?: string;
  relagatedRevenue?: number;
  rankingRule?: string;
  status?: string;
  up_ranked_point?: string;
  point_multiplier?: string;
};

export type RankingClassifyTable = {
  id?: string;
  name?: string;
  desc?: string;
  revenueFrom?: string;
  revenueTo?: string;
  discount?: string;
  point_multiplier?: string;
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
  discount?: number;
  point_multiplier?: number;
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
