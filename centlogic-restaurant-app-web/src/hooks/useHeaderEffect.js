import { useEffect } from "react";
import useHeaderSetter from "./useHeaderSetter";
export default function useHeaderEffect(header, deps = []) {
    const { setHeaderContext, clearHeaderContext } = useHeaderSetter();

    useEffect(() => {
        if (header) setHeaderContext(header);
        return () => {
            clearHeaderContext();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);
}