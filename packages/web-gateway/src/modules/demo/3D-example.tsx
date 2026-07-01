

// import { useAnimationFrame } from "framer-motion";
// import { useRef } from "react";
 import "./style.css";

// export function ThreeDExpample() {
//     const ref = useRef(null);

//     useAnimationFrame((t) => {
//         const rotate = Math.sin(t / 10000) * 200;
//         const y = (1 + Math.sin(t / 1000)) * -50;
//         ref.current.style.transform = `translateY(${y}px) rotateX(${rotate}deg) rotateY(${rotate}deg)`;
//     });

//     return (
//         <div className="container  py-20">
//             <div className="cube" ref={ref}>
//                 <div className="side front" />
//                 <div className="side left" />
//                 <div className="side right" />
//                 <div className="side top" />
//                 <div className="side bottom" />
//                 <div className="side back" />
//             </div>
//         </div>
//     );
// }

import { useAnimationFrame } from "framer-motion";
import { useRef } from "react";
// import "./ThreeDExample.css";

export function ThreeDExpample() {
    const ref = useRef(null);

    useAnimationFrame((t) => {
        const rotate = Math.sin(t / 10000) * 200;
        const y = (1 + Math.sin(t / 1000)) * -50;
        ref.current.style.transform = `translateY(${y}px) rotateX(${rotate}deg) rotateY(${rotate}deg)`;
    });

    return (
        <div className="container py-20">
            <div className="w-200 h-200 relative transform-style-preserve-3d cube" ref={ref}>
                <div className=" side front absolute w-full h-full bg-red-500 opacity-60 transform rotate-y-0 translate-z-100" />
                <div className=" side left absolute w-full h-full bg-yellow-400 opacity-60 transform rotate-y-90 translate-z-100" />
                <div className=" side right absolute w-full h-full bg-blue-500 opacity-60 transform rotate-y-270 translate-z-100" />
                <div className="side top absolute w-full h-full bg-green-400 opacity-60 transform rotate-x-90 translate-z-100" />
                <div className=" side bottom  absolute w-full h-full bg-purple-500 opacity-60 transform rotate-x-270 translate-z-100" />
                <div className="side back right absolute w-full h-full bg-pink-500 opacity-60 transform rotate-y-180 translate-z-100" />
            </div>
        </div>
    );
}

