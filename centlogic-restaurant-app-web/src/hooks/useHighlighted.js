import { useCallback, useState } from "react";

export default function useHighlighted(initial = null) {
    const [highlightedId, setHighlightedId] = useState(initial);

    const setHighlighted = useCallback((id) => setHighlightedId(id), []);
    const clearHighlighted = useCallback(() => setHighlightedId(null), []);
    const toggleHighlighted = useCallback((id) => setHighlightedId(prev => (prev === id ? null : id)), []);

    return { highlightedId, setHighlighted, clearHighlighted, toggleHighlighted };
}