import { observer } from "mobx-react";
import { useEffect, useRef } from "react";

interface IProps {
    children: any;
    isFocus?: boolean;
    className?: string;
}

export const WapperFocus = observer(({ className, isFocus, children }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (isFocus) {
            setTimeout(() => {
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            }, 200)
        }
    }, [isFocus])
    return <div className={className} ref={divRef}>
        {children}
    </div>
})
