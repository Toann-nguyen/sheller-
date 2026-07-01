import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function useFollowPointer() {
    const [point, setPoint] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handlePointerMove = ({ clientX, clientY }: MouseEvent) => {
            setPoint({ x: clientX, y: clientY });
        };

        window.addEventListener("pointermove", handlePointerMove);

        return () => {
            window.removeEventListener("pointermove", handlePointerMove);
        };
    }, []);

    return point;
}

export default function FollowPointer() {
    const point = useFollowPointer();
    const initialDistance = 20;

    return (
        <motion.div
            className=" cursor-none fixed z-[9999]"
            animate={{
                x: point.x - (point.x > 0 ? initialDistance : 0),
                y: point.y - (point.y > 0 ? initialDistance : 0),
            }}
            transition={{
                type: "spring",
                damping: 10,
                stiffness: 50,
                restDelta: 0.01
            }}
        >
            <div className=" box w-[50px] h-[50px] rounded-full  bg-gradient-to-r from-purple-500 to-pink-500">


            </div>
        </motion.div>
    );
}
