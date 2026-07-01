import gsap from "gsap";
import React from "react";

const { useLayoutEffect, useRef, useState } = React;
interface IProps {
    addAnimation: (item, index) => void;
    index: number;
    children: React.ReactNode;
    className?: string;
    rotation?: number;
}
export function ContentBannerRight({ className, children, addAnimation, rotation, index }: IProps) {
    const el = useRef<any>();

    useLayoutEffect(() => {
        console.log("Circle effect");
        const ctx = gsap.context(() => {
            const animation = gsap.to(el.current, { y: 500, opacity: 0, stagger: 0 });
            addAnimation(animation, index);
        });

        return () => ctx.revert();
    }, [addAnimation, index, rotation]);

    return <div className={className} ref={el}>{children}</div>;
}