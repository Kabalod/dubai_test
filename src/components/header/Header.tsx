import styles from "./Header.module.scss";
import { Button, Row, Col, Menu } from "antd";
import { Trans } from "@lingui/react/macro";
import { useLocation } from "react-router-dom";
import { MenuItem } from "@/types/global";

const items: MenuItem[] = [
    {
        label: (
            <a href="/">
                <Trans>Main</Trans>
            </a>
        ),
        key: "/",
    },
    {
        label: (
            <a href="/analytics">
                <Trans>Analytics</Trans>
            </a>
        ),
        key: "/analytics",
    },
    {
        label: (
            <a href="/dash">
                <Trans>Reports</Trans>
            </a>
        ),
        key: "/dash",
    },
    {
        label: (
            <a href="/dash">
                <Trans>Payments</Trans>
            </a>
        ),
        key: "/payments",
    },
];

const Header = () => {
    const location = useLocation();

    return (
        <Row className={styles.header}>
            <Col span={2}>
                <span>LOGO</span>
            </Col>
            <Col span={10}>
                <Menu
                    selectedKeys={items
                        .filter((item) => item?.key === location.pathname)
                        .map((item) => item?.key as string)}
                    mode="horizontal"
                    items={items}
                    className={styles.menu}
                />
            </Col>
            <Col span={4} offset={8} className={styles.buttonBlock}>
                <Button
                    size="middle"
                    shape="round"
                    className={styles.buttonStyle}
                >
                    Sign in
                </Button>
            </Col>
        </Row>
    );
};

export default Header;
