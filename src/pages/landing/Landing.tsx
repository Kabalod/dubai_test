import { Header } from "@/components/header";
import { MainFilters } from "@/components/MainFilters";
import Transactions from "@/components/Transactions/Transactions";
import Dashboard from "@/components/Dashboard/Dashboard";
import { useCallback, useState } from "react";
import {
    MergedTransactionType,
    Query,
    QueryGetAggregationsArgs,
    QuerySearchTransactionsArgs,
} from "@/api/dto";
import { GET_AGGREGATIONS, GET_TRANSACTIONS } from "@/api/queries";
import { useLazyQuery } from "@apollo/client/react";
import { getDateRange, throttle, TimeRange } from "@/Utilities/utils";
import { IMainQuery } from "@/components/MainFilters/typings";
import ModeSwitcher from "@/components/ModeSwitcher/ModeSwitcher";
import Separator from "@/components/Separator/Separator";
import { Breadcrumb } from "antd";
import { initialQueryState } from "@/components/MainFilters/MainFilters";
import { SorterResult, TablePaginationConfig } from "antd/es/table/interface";
import { Ordering } from "@/api/schema";

const Landing = () => {
    const [dateRange, setDateRange] = useState<string>("1 month");
    const [pagination, setPagination] = useState<TablePaginationConfig>({
        current: 1,
        pageSize: 10,
    });
    const [sortedInfo, setSortedInfo] = useState<
        SorterResult<MergedTransactionType>
    >({});

    const [queryState, setQueryState] = useState<IMainQuery>(initialQueryState);
    const [
        getTransactions,
        {
            data: transData,
            loading: isTransLoading,
            error: isTransError,
            fetchMore,
            // networkStatus,
        },
    ] = useLazyQuery<Query, QuerySearchTransactionsArgs>(GET_TRANSACTIONS, {
        // notifyOnNetworkStatusChange: true,
    });
    // const isFetchMoreLoading = networkStatus === NetworkStatus.fetchMore;

    const handlePageChange = (
        pagination: TablePaginationConfig,
        sorter:
            | SorterResult<MergedTransactionType>
            | SorterResult<MergedTransactionType>[]
    ) => {
        const page = pagination.current ?? 1;
        const pageSize = pagination.pageSize ?? 10;
        const srt = Array.isArray(sorter) ? sorter[0] : sorter;
        const order = srt.order;
        const isNewSort =
            srt.column?.title !== sortedInfo.column?.title ||
            srt.order !== sortedInfo.order;
        if (isNewSort) {
            setSortedInfo(srt);
            pagination = { ...pagination, current: 1 };
        }
        setPagination(pagination);

        fetchMore({
            variables: {
                ...queryState,
                offset: (page - 1) * pageSize,
                limit: 100,
                sorting: order === "ascend" ? Ordering.Asc : Ordering.Desc,
            },
            updateQuery: (prevResult, { fetchMoreResult }) => {
                if (!fetchMoreResult) return prevResult;

                const prevItems = !isNewSort
                    ? prevResult.searchTransactions.results
                    : [];
                const newItems = fetchMoreResult.searchTransactions.results;
                const merged = [...prevItems, ...newItems];
                const unique = Array.from(
                    new Map(merged.map((item) => [item.id, item])).values()
                );

                return {
                    __typename: prevResult.__typename,
                    searchTransactions: {
                        __typename: prevResult.searchTransactions.__typename,
                        results: unique,
                        pageInfo: {
                            ...fetchMoreResult.searchTransactions.pageInfo,
                        },
                        totalCount:
                            fetchMoreResult.searchTransactions.totalCount,
                    },
                    getAggregations: prevResult.getAggregations,
                };
            },
        });
    };

    const throttledGetTransactions = useCallback(
        throttle((obj: IMainQuery) => {
            getTransactions({ variables: obj });
        }, 400),
        [getTransactions]
    );
    const [
        getAggregations,
        { data: aggrData, loading: isAggrLoading, error: isAggrError },
    ] = useLazyQuery<Query, QueryGetAggregationsArgs>(GET_AGGREGATIONS);

    const throttledGetAggregations = useCallback(
        throttle((obj: IMainQuery) => {
            getAggregations({ variables: obj, fetchPolicy: "network-only" });
        }, 400),
        [getAggregations]
    );

    const onSearch = (obj: IMainQuery) => {
        throttledGetTransactions(obj);
        throttledGetAggregations(obj);

        setQueryState(obj);
        setDateRange(obj.periods);
        setPagination({ ...pagination, current: 1 });
        setSortedInfo({});
    };

    const breadcrumbs = [{ title: "DLD" }, { title: "Appartments" }];

    return (
        <>
            <Header />
            <ModeSwitcher />
            <Separator offset={24} />
            <Breadcrumb separator={"∙"} items={breadcrumbs} />
            <MainFilters onSearch={onSearch} />
            <Dashboard
                data={aggrData ? aggrData.getAggregations : null}
                isLoading={isAggrLoading}
            />
            <Transactions
                data={transData ? transData.searchTransactions : null}
                pagination={pagination}
                sortedInfo={sortedInfo}
                isTransLoading={isTransLoading}
                dateRange={getDateRange(dateRange as TimeRange)}
                handlePageChange={handlePageChange}
            />
        </>
    );
};

export default Landing;
