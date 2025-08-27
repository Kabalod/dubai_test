import React, { useState } from "react";
import { Segmented } from "antd";
import SignUpForm from "./SignUpForm";
import LoginForm from "./LoginForm";
import styles from "./Auth.module.scss";

const Auth: React.FC = () => {
    const [authMode, setAuthMode] = useState<"login" | "register">("login");

    return (
        <div className={styles.container}>
            <div className={styles.leftContainer}>
                <div className={styles.logo}>LOGO</div>
            </div>

            <div className={styles.rightContainer}>
                <div className={styles.wrapper}>
                    <Segmented
                        options={["Sign up", "Log in"]}
                        onChange={(val) =>
                            setAuthMode(
                                val === "Sign up" ? "register" : "login"
                            )
                        }
                        className={styles.segments}
                    />
                    {authMode === "register" ? <SignUpForm /> : <LoginForm />}
                </div>
            </div>
        </div>
    );
};

export default Auth;
