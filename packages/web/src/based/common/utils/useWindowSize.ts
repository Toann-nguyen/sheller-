import _ from 'lodash';
import { useEffect, useState } from 'react';

export function useWindowSize() {
    const [size, setSize] = useState([0, 0]);
    useEffect(() => {
        const handleResize = _.debounce(() => {
            setSize([window.innerWidth, window.innerHeight]);
        }, 100);
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    return size;
}