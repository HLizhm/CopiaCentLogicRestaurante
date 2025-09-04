import { useCallback } from "react";
import { useOutletContext } from "react-router-dom";

export default function useHeaderSetter() {
    const outlet = useOutletContext() || {};
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const setHeader = outlet.setHeader || (() => { });

    const setHeaderContext = useCallback((header = null) => {
        if (!setHeader) return;
        if (!header) {
            setHeader(null);
            return;
        }
        
        const {
            title = "",
            description = header.viewDescription ?? header.description ?? "",
            className = "",
            children = null,
            isNested = false,
        } = header;

        setHeader({ title, description, className, children, isNested });
    }, [setHeader]);

    const clearHeaderContext = useCallback(() => {
        if (!setHeader) return;
        setHeader(null);
    }, [setHeader]);

    return { setHeaderContext, clearHeaderContext };
}
