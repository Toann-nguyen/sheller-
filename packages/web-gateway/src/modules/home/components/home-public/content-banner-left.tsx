import gsap from "gsap";
import React from "react";

const { useLayoutEffect, useRef, useState } = React;

interface IProps {
    addAnimation: (item, index) => void;
    index: number;
    children: React.ReactNode;
    className?: string;
}
export function ContentBannerLeft({ className, addAnimation, children, index }: IProps) {
    const el = useRef<any>();

    useLayoutEffect(() => {
        console.log("Box effect");
        const ctx = gsap.context(() => {
            const animation = gsap.to(el.current, { x: -500, opacity: 0, stagger: 0 });
            addAnimation(animation, index);
        });

        return () => ctx.revert();
    }, [addAnimation, index]);

    return <div className={className} ref={el}>{children}</div>;
}