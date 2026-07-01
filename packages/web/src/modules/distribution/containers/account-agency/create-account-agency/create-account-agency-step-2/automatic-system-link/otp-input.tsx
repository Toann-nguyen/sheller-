import { SEND_STATUS_CODE } from "core-model";
import { useCreateAccountAgencyContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

interface IProps {
    length: number;
    onSendCode: (code: string) => void;
};

let currentIndex: number = 0;

export const OTPInput = observer(({ length = 6, onSendCode }: IProps) => {
    const [t] = useTranslation('distribution-account-agency');
    const [otp, setOtp] = useState(Array(length).fill(''));
    const inputs = useRef<(HTMLInputElement | null)[]>([]);
    const { onSendOresId, handleResendCode, data } = useCreateAccountAgencyContext();

    const [timer, setTimer] = useState(60);
    useEffect(() => {
        if (timer > 0) {
            const countdown = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(countdown);
        }
    }, [timer]);

    const reSendCode = () => {
        setTimer(60);
        handleResendCode();
    }

    const handleChange = (e) => {
        const { value } = e.target;

        // Chỉ cho phép nhập số từ 0 đến 9
        if (value.match(/^\d$/)) {
            const newOtp = [...otp];
            newOtp[currentIndex] = value;
            setOtp(newOtp);

            if (value.length === 1 && currentIndex < length - 1) {
                inputs.current[currentIndex + 1]?.focus();
            }
        }

        // Di chuyển focus về ô trước đó khi xoá ký tự
        if (value.length === 0 && currentIndex > 0) {
            inputs.current[currentIndex - 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        currentIndex = index;
        if (e.key === 'Backspace') {
            const newOtp = [...otp];
            newOtp[currentIndex] = ''; // Xóa mã ở ô hiện tại
            setOtp(newOtp);

            // Chuyển focus về ô trước đó nếu ô hiện tại trống
            if (currentIndex > 0 && newOtp[currentIndex] === '') {
                inputs.current[currentIndex - 1]?.focus();
            }
        }
    };

    // Kiểm tra nếu mã OTP đầy đủ thì gọi hàm onSendCode
    useEffect(() => {
        console.log('OTP changed:', otp);
        if (otp.every((digit) => digit !== '')) {
            onSendCode(otp.join('')); // Chuyển OTP thành chuỗi và gọi hàm
        }
    }, [otp]);


    return (
        <div className="flex flex-col">
            <div className="flex items-center gap-3">
                <div className="flex space-x-2">
                    {otp.map((_, index) => (
                        <div className="input" key={index}>
                            <input
                                type="text"
                                maxLength={1}
                                value={otp[index]}
                                onChange={handleChange}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                ref={(el) => (inputs.current[index] = el)}
                                className={`w-6 h-8 border-b border-gray-200 text-center text-lg focus:outline-none focus:border-blue-500 
                                    ${data.sendStatus === SEND_STATUS_CODE.WROND_CODE ? 'border-b-red-300' : ''}`}
                            />
                        </div>
                    ))}
                </div>
                {data.sendStatus === SEND_STATUS_CODE.WROND_CODE &&
                    <div>
                        <span className="text-red-300">{t('wrong_code')}</span>
                    </div>
                }
            </div>
            <div className="flex gap-1">
                <span className="text-gray-700">{t('reminder_code')}</span>
                <span
                    className="text-blue-400 cursor-pointer"
                    onClick={reSendCode}
                >
                    {t('resend_code')}
                </span>

                <span className="text-gray-500">
                    (00:{timer})
                </span>

            </div>
        </div>
    );
});
