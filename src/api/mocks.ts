import {
    GET_AGGREGATIONS,
    GET_TRANSACTIONS,
    SEARCH_AUTOCOMPLETE_BUILDING,
} from "./queries";
import { gql } from "graphql-tag";

const thirtyItems = Array.from(Array(30).keys());

export const mocks = [
    {
        request: {
            query: GET_TRANSACTIONS,
            variables: {
                transactionType: "SALE",
                searchSubstring: "",
                propertyComponents: [],
                periods: "1 month",
                offset: 0,
                limit: 100,
                sorting: "DESC",
            },
        },
        result: {
            data: {
                searchTransactions: {
                    __typename: "TransactionConnection",
                    results: thirtyItems.map((i) => ({
                        __typename: "Transaction",
                        id: i.toString(),
                        areaNameEn: `Mock Area ${i}`,
                        roomsEn: `${(i % 4) + 1} B/R`,
                        actualWorth: 1500000 * ((i % 10) + 1),
                        meterSalePrice: 1200 * ((i % 10) + 1),
                        developerNameEn: `Mock Developer ${i}`,
                        dealYear: 2024,
                        dateOfTransaction: "2024-03-15",
                        buildingName: `Mock Building ${i}`,
                        locationName: `Mock Location ${i}`,
                        sqm: 120 + i * 5,
                        roi: 6.5 + i * 0.1,
                    })),
                    pageInfo: {
                        __typename: "PageInfo",
                        offset: 0,
                        limit: 100,
                    },
                    totalCount: 30,
                },
            },
        },
    },
    {
        request: {
            query: GET_AGGREGATIONS,
            variables: {
                transactionType: "SALE",
                searchSubstring: "",
                propertyComponents: [],
                periods: "1 month",
            },
        },
        result: {
            data: {
                getAggregations: {
                    __typename: "AggregationResultType",
                    totalBuildings: 120,
                    totalDeals: 3456,
                    totalProperties: 800,
                    growthDynamicPercent: 15.5,
                    averagePrice: {
                        __typename: "AggregationType",
                        value: 1200000,
                        dynamic: 5.2,
                        versus: 1100000,
                        comparison: 9.1,
                        range: "",
                    },
                    medianPrice: {
                        __typename: "AggregationType",
                        value: 1100000,
                        dynamic: 3.1,
                        versus: 1050000,
                        comparison: 4.8,
                        range: "",
                    },
                    averagePricePerSQM: {
                        __typename: "AggregationType",
                        value: 1200,
                        dynamic: 2.1,
                        versus: 1150,
                        comparison: 4.3,
                        range: "",
                    },
                    priceRange: {
                        __typename: "AggregationType",
                        value: 0,
                        dynamic: 0,
                        versus: 0,
                        comparison: 0,
                        range: "500000-5000000",
                    },
                    deals: {
                        __typename: "AggregationType",
                        value: 500,
                        dynamic: -3.4,
                        versus: 520,
                        comparison: -3.8,
                        range: "",
                    },
                    dealsVolume: {
                        __typename: "AggregationType",
                        value: 600000000,
                        dynamic: 10,
                        versus: 550000000,
                        comparison: 9.1,
                        range: "",
                    },
                    liquidity: {
                        __typename: "AggregationType",
                        value: 85.5,
                        dynamic: 1.2,
                        versus: 84,
                        comparison: 1.8,
                        range: "",
                    },
                    roi: {
                        __typename: "AggregationType",
                        value: 7.8,
                        dynamic: 0.5,
                        versus: 7.5,
                        comparison: 4.0,
                        range: "",
                    },
                },
            },
        },
    },
    {
        request: {
            query: SEARCH_AUTOCOMPLETE_BUILDING,
            variables: {
                search: "test",
            },
        },
        result: {
            data: {
                autocomplete: {
                    __typename: "AutocompleteResult",
                    areas: [{ id: "1", nameEn: "Test Area" }],
                    buildings: [{ id: "1", buildingNumber: "B1", nameEn: "Test Building" }],
                    projects: [{ id: "1", projectNumber: "P1", englishName: "Test Project" }],
                },
            },
        },
    },
    {
        request: {
            query: gql`
                query GetAnalyticsTable($filter: String!) {
                    analyticsTable(filter: $filter) {
                        id
                        building
                        num_apart
                        assessment
                        rent_deals
                        sale_deals
                        rent_sqm
                        rent_ary
                        sales_sqm
                        sales_ary
                    }
                }
            `,
            variables: { filter: "Building" },
        },
        result: {
            data: {
                analyticsTable: Array.from(Array(10).keys()).map((i) => ({
                    __typename: "AnalyticsRow",
                    id: `analytics-${i}`,
                    building: `Analytics Building ${i}`,
                    num_apart: 100 + i * 5,
                    assessment: 0.8 + i * 0.01,
                    rent_deals: 10 + i,
                    sale_deals: 5 + i,
                    rent_sqm: 150 + i * 2,
                    rent_ary: 1800 + i * 10,
                    sales_sqm: 2000 + i * 15,
                    sales_ary: 24000 + i * 100,
                })),
            },
        },
    },
];
