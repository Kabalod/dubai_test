import React, { useState } from "react";
import { Card, Select, Button, Table, Collapse, Segmented } from "antd";
import styles from "./Analytics.module.scss";
import { useQuery } from "@apollo/client";
import { gql } from "@apollo/client";
import { GET_ANALYTICS_TABLE } from "@/api/queries";

const { Option } = Select;
const { Panel } = Collapse;

const Filters = () => {
    const [selectedOption, setSelectedOption] = useState("Building");

    return (
        <>
            <div className={styles.filters}>
                <Segmented
                    options={["Building", "Districts", "Developer"]}
                    value={selectedOption}
                    onChange={setSelectedOption}
                    className={styles.segmented}
                />
                <Select placeholder="Naming" className={styles.select}>
                    <Option value="name1">Name 1</Option>
                    <Option value="name2">Name 2</Option>
                </Select>
                <Button type="primary" className={styles.button}>
                    Search
                </Button>
            </div>
        </>
    );
};

const DeveloperAnalytics = () => {
    return (
        <Collapse className={styles.expandable}>
            <Panel header="Developer Analytics" key="1">
                <p>Placeholder for analytics content</p>
            </Panel>
        </Collapse>
    );
};

const MoreAnalytics = () => {
    return (
        <Collapse className={styles.expandable}>
            <Panel header="More Analytics" key="2">
                <p>Additional analytics information</p>
            </Panel>
        </Collapse>
    );
};

const DeveloperBuilding = () => {
    return (
        <Card title="Developer's Building" className={styles.card}>
            <p>Building-related content</p>
        </Card>
    );
};

const columns = [
    { title: "Building", dataIndex: "building", key: "building" },
    { title: "Num of apart", dataIndex: "num_apart", key: "num_apart" },
    { title: "Assessment", dataIndex: "assessment", key: "assessment" },
    { title: "Rent deals", dataIndex: "rent_deals", key: "rent_deals" },
    { title: "Sale deals", dataIndex: "sale_deals", key: "sale_deals" },
    { title: "Rent per sqm, AED", dataIndex: "rent_sqm", key: "rent_sqm" },
    { title: "Rent average ARY", dataIndex: "rent_ary", key: "rent_ary" },
    { title: "Sales per sqm, AED", dataIndex: "sales_sqm", key: "sales_sqm" },
    { title: "Sales average ARY", dataIndex: "sales_ary", key: "sales_ary" },
];

const AnalyticsTable = () => {
    const { data, loading, error } = useQuery(GET_ANALYTICS_TABLE, {
        variables: { filter: "Building" },
    });

    const tableData =
        data?.analyticsTable.map((row: any) => ({ ...row, key: row.id })) || [];

    return (
        <div className={styles.tableContainer}>
            <Table
                columns={columns}
                dataSource={tableData}
                loading={loading}
                pagination={false}
                className={styles.table}
            />
            <div className={styles.showMore}>
                <Button type="link">Show more</Button>
            </div>
        </div>
    );
};

const DeveloperTable = () => {
    const { data, loading, error } = useQuery(GET_ANALYTICS_TABLE, {
        variables: { filter: "Building" },
    });

    const tableData =
        data?.analyticsTable.map((row: any) => ({ ...row, key: row.id })) || [];

    return (
        <div className={styles.tableContainer}>
            <Table
                columns={columns}
                dataSource={tableData}
                loading={loading}
                pagination={false}
                className={styles.table}
            />
            <div className={styles.showMore}>
                <Button type="link">Show more</Button>
            </div>
        </div>
    );
};

const Analytics = () => {
    return (
        <div className={styles.analyticsContainer}>
            <Filters />
            <DeveloperAnalytics />
            <MoreAnalytics />
            <DeveloperBuilding />
            <AnalyticsTable />
            <DeveloperTable />
        </div>
    );
};

export default Analytics;
