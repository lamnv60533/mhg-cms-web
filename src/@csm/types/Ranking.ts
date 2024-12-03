export type RankingClassifyType = {
    id?: string;
    name: string;
    desc: string;
    revenueFrom: string;
    revenueTo: string;
    discount: string;
    relagatedRevenue: number;
    status: string;
  };

  export type RankingClassifyTable = {
    id?: string;
    name?: string;
    desc?: string;
    revenueFrom?: string;
    revenueTo?: string;
    discount?: string;
    relagatedRevenue?: number;
    status?: string;
  };

  export type RankingClassifyRequest = {
    id?: string;
    name?: string;
    descriptions?: string;
    revenue_from?: string;
    revenue_to?: string;
    discount?: string;
    relagated_revenue?: number;
    status?: string;
  };

  export type CharterTableType = {
    id?: string;
    name: string;
    desc: string;
    month: number;
    status: string;
  }

  export type CharterRespond = {
    id?: string;
    name?: string;
    description?: string;
    duration_in_months?: number;
    status?: string;
  };