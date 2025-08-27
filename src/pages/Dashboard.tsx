import { useQuery } from "@apollo/client";
import { GET_AGGREGATIONS, GET_TRANSACTIONS } from "@/api/queries";
import {
    SearchTransactionsQuery,
    SearchTransactionsQueryVariables,
    GetAggregationsQuery,
    GetAggregationsQueryVariables,
} from "@/api/schema";
import { useState } from "react";
import MainFilters, {
    IMainQuery,
    initialQueryState,
} from "@/components/MainFilters/MainFilters";
import DashboardComponent from "@/components/Dashboard/Dashboard";
import Transactions from "@/components/Transactions/Transactions";
import { SorterResult } from "antd/es/table/interface";
import { MergedTransactionType } from "@/api/dto";
import { TablePaginationConfig } from "antd";
import Chart from "@/components/Chart";

function Dashboard() {
    const [query, setQuery] = useState<IMainQuery>(initialQueryState);

    const {
        data: transData,
        loading: isTransLoading,
        error: transError,
    } = useQuery<SearchTransactionsQuery, SearchTransactionsQueryVariables>(
        GET_TRANSACTIONS,
        {
            variables: { ...query },
        }
    );

    const {
        data: aggData,
        loading: isAggLoading,
        error: aggError,
    } = useQuery<GetAggregationsQuery, GetAggregationsQueryVariables>(
        GET_AGGREGATIONS,
        {
            variables: {
                transactionType: query.transactionType,
                searchSubstring: query.searchSubstring,
                propertyComponents: query.propertyComponents,
                periods: query.periods,
            },
        }
    );

    const handlePageChange = (
        pagination: TablePaginationConfig,
        sorter:
            | SorterResult<MergedTransactionType>
            | SorterResult<MergedTransactionType>[]
    ) => {
        const { current, pageSize } = pagination;
        const offset = current && pageSize ? (current - 1) * pageSize : 0;
        const limit = pageSize || 100;
        const newQuery = { ...query, offset, limit };
        setQuery(newQuery);
    };

    if (aggError || transError) {
        return <p>Error: {aggError?.message || transError?.message}</p>;
    }

    return (
        <>
            <MainFilters onSearch={setQuery} />
            <DashboardComponent
                data={aggData?.getAggregations}
                isLoading={isAggLoading}
            />
            <Chart data={transData?.searchTransactions?.results} />
            <Transactions
                data={transData?.searchTransactions}
                isTransLoading={isTransLoading}
                pagination={{
                    current: query.offset / query.limit + 1,
                    pageSize: query.limit,
                    total: transData?.searchTransactions?.totalCount,
                }}
                sortedInfo={{}}
                dateRange={["2024-01-01", "2024-12-31"]}
                handlePageChange={handlePageChange}
            />
        </>
    );
}

export default Dashboard;
