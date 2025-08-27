/* eslint-disable react/react-in-jsx-scope */
import { useState } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { ApolloProvider } from "@apollo/client";
import { client } from "@/api/client";
import Routes from "@/modules/routes";
import { I18nProvider } from "@lingui/react";
import { i18n } from "@lingui/core";
import { messages as enMessages } from "@/locales/en/messages";
import { messages as ruMessages } from "@/locales/ru/messages";
import { messages as deMessages } from "@/locales/de/messages";
import { MockedProvider } from "@apollo/client/testing";
import { mocks } from "@/api/mocks";

i18n.load({
    en: enMessages,
    ru: ruMessages,
    de: deMessages,
});

i18n.activate("en"); // Default language
import { ConfigProvider } from "antd";
import { theme } from "antd";

enum ThemeValues {
    Dark = "dark",
    Light = "light",
}

function App() {
    const [appTheme, setAppTheme] = useState<ThemeValues>(() => {
        return localStorage.getItem("theme") === "dark"
            ? ThemeValues.Dark
            : ThemeValues.Light;
    });

    const toggleTheme = () => {
        const newTheme = appTheme ? ThemeValues.Light : ThemeValues.Dark;
        setAppTheme(newTheme);
        localStorage.setItem(
            "theme",
            newTheme ? ThemeValues.Dark : ThemeValues.Light
        );
    };

    return (
        <ConfigProvider
            theme={{
                algorithm:
                    appTheme === ThemeValues.Dark
                        ? theme.darkAlgorithm
                        : theme.defaultAlgorithm,
                token: {
                    colorPrimary: "#335CFF",
                    borderRadius: 4,
                },
                components: {
                    Menu: {
                        activeBarHeight: 0,
                        itemSelectedColor: "#335CFF",
                    },
                },
            }}
        >
            <MockedProvider mocks={mocks} addTypename={false}>
                <I18nProvider i18n={i18n}>
                    <Router>
                        <Routes />
                    </Router>
                </I18nProvider>
            </MockedProvider>
        </ConfigProvider>
    );
}

export default App;
