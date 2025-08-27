import { i18n } from "@lingui/core";
import React, { useEffect, useState } from "react";

const languages = {
    en: "English",
    ru: "Русский",
    de: "Deutsch",
};

const LanguageSwitcher: React.FC = () => {
    const [language, setLanguage] = useState("en");
    const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setLanguage(e.target.value);
    };

    useEffect(() => {
        i18n.activate(language);
    }, [language]);

    return (
        <div>
            <select
                value={language}
                onChange={handleLanguageChange}
                style={{ margin: "10px 0" }}
            >
                {Object.entries(languages).map(([code, name]) => (
                    <option key={code} value={code}>
                        {name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default LanguageSwitcher;
