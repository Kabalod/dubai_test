import React, { useState } from "react";
import { useMutation } from "@apollo/client";
import { LOGIN_MUTATION } from "@/api/mutations";
import { Form, Input, Button, Typography, Checkbox } from "antd";
import styles from "./Auth.module.scss";
import { Trans } from "@lingui/react/macro";

type OtpKey = `otp${number}` | "email";

type FieldType = {
    [key in OtpKey]?: string;
};

enum Steps {
    Join = 0,
    Confirm = 1,
    Details = 2,
}

const otpLength = 6;

const SignUpForm: React.FC = () => {
    const { Text } = Typography;
    const [email, setEmail] = useState<string>("");
    const [login, { loading, error }] = useMutation(LOGIN_MUTATION);

    const [currentStep, setCurrentStep] = useState(Steps.Join);

    const handleSignUp = async (values: FieldType) => {
        try {
            setEmail(values.email as string);
            const response = await login({
                variables: { email: values.email },
            });
            const token = response.data?.login.token;
            if (token) {
                localStorage.setItem("auth-token", token);
            }
            setCurrentStep(Steps.Confirm);
        } catch (err) {
            console.error(err);
        }
    };

    const handleValidation = async (values: FieldType) => {
        try {
            let otpCode = "";
            for (let index = 0; index < otpLength; index++) {
                const key = `otp${index}` as OtpKey;
                otpCode += values[key];
                // await confirmValidation
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handelFinishRegister = () => {
        console.log("finish register");
    };

    const resendCode = () => {
        console.log("resend code");
    };

    return (
        <>
            {currentStep === Steps.Join && (
                <>
                    <h2 className={styles.title}>
                        <Trans>Join us for free!</Trans>
                    </h2>
                    <span className={styles.labelText}>
                        <Trans>Enter an email to get started</Trans>
                    </span>

                    <Form onFinish={handleSignUp} className={styles.form}>
                        <Form.Item<FieldType>
                            name="email"
                            rules={[
                                {
                                    required: true,
                                    message: "Enter an email to get started",
                                },
                            ]}
                        >
                            <Input
                                value={email}
                                size="large"
                                placeholder="Email"
                                className={styles.input}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Form.Item>

                        <Form.Item>
                            <Button
                                type="primary"
                                block
                                size="large"
                                disabled={loading}
                                className={styles.confirmButton}
                            >
                                <Trans>SIGN UP</Trans>
                            </Button>
                        </Form.Item>

                        <Form.Item>
                            <Checkbox className={styles.checkbox}>
                                <span className={styles.agreement}>
                                    <Trans>
                                        I have read the&nbsp;
                                        <a href="/policy" target="_blank">
                                            policy agreement
                                        </a>
                                        &nbsp;and I consent to the processing of
                                        personal data
                                    </Trans>
                                </span>
                            </Checkbox>
                        </Form.Item>

                        {error && (
                            <Text type="danger">Error: {error.message}</Text>
                        )}
                    </Form>
                </>
            )}
            {currentStep === Steps.Confirm && (
                <>
                    <h2 className={styles.titleConfirm}>
                        <Trans>We have sent the code to {email}</Trans>
                    </h2>
                    <span className={styles.labelText}>
                        <Trans>
                            Enter the code to complete the registration
                        </Trans>
                    </span>
                    <Form onFinish={handleValidation} className={styles.form}>
                        <div className={styles.formValidation}>
                            <Form.Item
                                name="top"
                                className={styles.otpInput}
                                rules={[
                                    {
                                        required: true,
                                        message: "Required",
                                    },
                                ]}
                            >
                                <Input.OTP length={otpLength} />
                            </Form.Item>
                        </div>
                        <Form.Item>
                            <Button
                                type="primary"
                                block
                                size="large"
                                htmlType="submit"
                                className={styles.confirmButton}
                            >
                                <Trans>CONFIRM</Trans>
                            </Button>
                        </Form.Item>
                        <div className={styles.resendCodeWrapper}>
                            <a
                                onClick={resendCode}
                                className={styles.resendCode}
                            >
                                <Trans>Send the code again</Trans>
                            </a>
                        </div>
                    </Form>
                </>
            )}
            {currentStep === Steps.Details && (
                <>
                    <h2 className={styles.title}>
                        <Trans>Welcome!</Trans>
                    </h2>
                    <Form
                        onFinish={handelFinishRegister}
                        className={styles.form}
                    >
                        <Form.Item
                            name="name"
                            rules={[
                                { required: true, message: "Enter your name" },
                            ]}
                        >
                            <Input
                                size="large"
                                placeholder="Name"
                                className={styles.input}
                            />
                        </Form.Item>

                        <Form.Item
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

                        <Form.Item
                            name="confirmPassword"
                            rules={[
                                {
                                    required: true,
                                    message: "Confirm your password",
                                },
                                ({ getFieldValue }) => ({
                                    validator(_, value) {
                                        if (
                                            !value ||
                                            getFieldValue("password") === value
                                        ) {
                                            return Promise.resolve();
                                        }
                                        return Promise.reject(
                                            new Error("Passwords do not match!")
                                        );
                                    },
                                }),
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
                                CREATE ACCOUNT
                            </Button>
                        </Form.Item>
                    </Form>
                </>
            )}
        </>
    );
};

export default SignUpForm;
