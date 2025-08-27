import React, { useState } from "react";
import { Form, Input, Button } from "antd";
import styles from "./Auth.module.scss";
import { Trans } from "@lingui/react/macro";
import { useNavigate } from "react-router-dom";

type LoginFormType = {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
};
enum Steps {
    Login = 0,
    Recover = 1,
    Confirm = 2,
    Reset = 3,
    Success = 4,
}

const LoginForm: React.FC = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(Steps.Login);

    const [email, setEmail] = useState("");
    const [timeToResend, setTimeToResend] = useState(45);

    const handleLogin = (values: LoginFormType) => {
        console.log("Login user", values);
        navigate("/");
    };

    const handleForgotPassword = () => {
        setCurrentStep(Steps.Recover);
    };

    const handleRecovery = (values: LoginFormType) => {
        setEmail(values.email!);
        setCurrentStep(Steps.Reset);
    };

    const handleResend = () => {
        console.log("email resent");
    };

    const handleReset = () => {
        setCurrentStep(Steps.Success);
    };

    return (
        <>
            {currentStep === Steps.Login && (
                <>
                    <h2 className={styles.title}>
                        <Trans>Log in to your account</Trans>
                    </h2>
                    <Form onFinish={handleLogin} className={styles.form}>
                        <Form.Item<LoginFormType>
                            name="email"
                            rules={[
                                { required: true, message: "Enter your email" },
                            ]}
                        >
                            <Input
                                size="large"
                                placeholder="Email"
                                className={styles.input}
                            />
                        </Form.Item>

                        <Form.Item<LoginFormType>
                            name="password"
                            rules={[
                                {
                                    required: true,
                                    message: "Enter your password",
                                },
                            ]}
                        >
                            <Input.Password
                                size="large"
                                placeholder="Password"
                                className={styles.input}
                            />
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                block
                                size="large"
                                htmlType="submit"
                                className={styles.confirmButton}
                            >
                                <Trans>LOG IN</Trans>
                            </Button>
                        </Form.Item>
                        <div className={styles.resendCodeWrapper}>
                            <a
                                onClick={handleForgotPassword}
                                className={styles.resendCode}
                            >
                                <Trans>Forgot your password?</Trans>
                            </a>
                        </div>
                    </Form>
                </>
            )}
            {currentStep === Steps.Recover && (
                <>
                    <h2 className={styles.title}>
                        <Trans>Password Recovery</Trans>
                    </h2>
                    <Form onFinish={handleRecovery} className={styles.form}>
                        <Form.Item<LoginFormType>
                            name="email"
                            rules={[
                                { required: true, message: "Enter your email" },
                            ]}
                        >
                            <Input
                                size="large"
                                placeholder="Email"
                                className={styles.input}
                            />
                        </Form.Item>
                        <Form.Item>
                            <Button
                                type="primary"
                                block
                                size="large"
                                htmlType="submit"
                                className={styles.confirmButton}
                            >
                                <Trans>NEXT</Trans>
                            </Button>
                        </Form.Item>
                    </Form>
                </>
            )}

            {currentStep === Steps.Confirm && (
                <>
                    <h2 className={styles.title}>
                        <Trans>We have sent email to {email}</Trans>
                    </h2>
                    <Form onFinish={handleResend} className={styles.form}>
                        <Form.Item>
                            <Button
                                type="primary"
                                block
                                size="large"
                                htmlType="submit"
                                className={styles.confirmButton}
                            >
                                <Trans>RESEND</Trans>
                            </Button>
                        </Form.Item>
                        <div className={styles.resendCodeWrapper}>
                            <a
                                onClick={handleForgotPassword}
                                className={styles.resendCode}
                            >
                                <Trans>You can resend the email after</Trans>
                                {timeToResend}
                            </a>
                        </div>
                    </Form>
                </>
            )}

            {currentStep === Steps.Reset && (
                <>
                    <h2 className={styles.title}>
                        <Trans>Password reset</Trans>
                    </h2>
                    <Form onFinish={handleReset} className={styles.form}>
                        <Form.Item<LoginFormType>
                            name="password"
                            rules={[
                                {
                                    required: true,
                                    message: "Enter your password",
                                },
                            ]}
                        >
                            <Input.Password
                                size="large"
                                placeholder="Password"
                                className={styles.input}
                            />
                        </Form.Item>
                        <Form.Item<LoginFormType>
                            name="confirmPassword"
                            rules={[
                                {
                                    required: true,
                                    message: "Enter your password",
                                },
                            ]}
                        >
                            <Input.Password
                                size="large"
                                placeholder="Repeat password"
                                className={styles.input}
                            />
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                block
                                size="large"
                                htmlType="submit"
                                className={styles.confirmButton}
                            >
                                <Trans>CHANGE PASSWORD</Trans>
                            </Button>
                        </Form.Item>
                    </Form>
                </>
            )}
            {currentStep === Steps.Success && (
                <>
                    <h2 className={styles.title}>
                        <Trans>Password has been successfully updated</Trans>
                    </h2>
                    <span className={styles.labelText}>
                        <Trans>Now you can log in using a new password</Trans>
                    </span>
                    <Form onFinish={handleLogin} className={styles.form}>
                        <Form.Item<LoginFormType>
                            name="email"
                            rules={[
                                { required: true, message: "Enter your email" },
                            ]}
                        >
                            <Input
                                size="large"
                                placeholder="Email"
                                className={styles.input}
                            />
                        </Form.Item>

                        <Form.Item<LoginFormType>
                            name="password"
                            rules={[
                                {
                                    required: true,
                                    message: "Enter your password",
                                },
                            ]}
                        >
                            <Input.Password
                                size="large"
                                placeholder="Password"
                                className={styles.input}
                            />
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                block
                                size="large"
                                htmlType="submit"
                                className={styles.confirmButton}
                            >
                                <Trans>LOG IN</Trans>
                            </Button>
                        </Form.Item>
                    </Form>
                </>
            )}
        </>
    );
};

export default LoginForm;
