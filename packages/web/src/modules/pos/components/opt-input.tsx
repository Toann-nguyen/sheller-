import { useEffect, useRef, useState } from 'react';
import './opt-input.css';

type InputProps = {
    length?: number;
    onComplete: (pin: string) => void;
};


const OTPInput = ({ length = 4, onComplete }: InputProps) => {
    const inputRef = useRef<HTMLInputElement[]>(Array(length).fill(null));
    const [OTP, setOTP] = useState<string[]>(Array(length).fill(''));

    const handleTextChange = (input: string, index: number) => {
        const newPin = [...OTP];
        newPin[index] = input;
        setOTP(newPin);

        if (input.length === 1 && index < length - 1) {
            inputRef.current[index + 1]?.focus();
        }


        if (input.length === 0 && index > 0) {
            inputRef.current[index - 1]?.focus();
        }

        onComplete(newPin.join(''));
    };

    useEffect(() => {
        inputRef.current.forEach((input) => {
            if (input) {
                input.addEventListener('input', (e) => {
                    const target = e.target as HTMLInputElement;
                    const value = target.value;
                    const parent = target.parentElement;

                    if (parent) {
                        const symbols = parent.querySelectorAll('.password-symbol');
                        symbols.forEach((symbol) => symbol.remove());
                        if (value !== '') {
                            for (let i = 0; i < value.length; i++) {
                                const span = document.createElement('span');
                                span.className = 'password-symbol';
                                span.textContent = '*'; // Hoặc ký tự bạn muốn hiển thị
                                parent.appendChild(span);
                            }
                        }
                    }
                });
            }
        });
    }, []);

    return (
        <div className={`grid grid-cols-5 gap-3`}>
            {Array.from({ length }, (_, index) => (
                <div className="input-hidden w-full" key={index}>
                    <input
                        type="password"
                        maxLength={1}
                        value={OTP[index]}
                        onChange={(e) => handleTextChange(e.target.value, index)}
                        ref={(ref) => (inputRef.current[index] = ref as HTMLInputElement)}
                        className="border-b w-full text-center border-border-slate-500 focus:border-blue-600 h-[48px] outline-none"
                        style={{ marginRight: index === length - 1 ? '0' : '10px' }}
                    />
                </div>
            ))}
        </div>
    );
};


export default OTPInput;