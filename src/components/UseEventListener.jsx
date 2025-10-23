import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";

function useEventListener(target, type, handler, options) {
    const saveHandler = useRef(handler);

    useLayoutEffect(() => {
        saveHandler.current = handler
    }, [handler])

    useEffect(() => {
        if (!target?.addEventListener) return;

        function eventListener(event) {
            saveHandler.current(event);
        }

        let finalOption = options

        const isScrollEvent = ['scroll', 'wheel', 'touchmove'].includes(type)
        if (isScrollEvent && options?.passive === undefined) {
            finalOption = { ...options, passive: true }
        }

        target.addEventListener(type, eventListener, finalOption)

        return () => {
            target.removeEventListener(type, eventListener, finalOption)
        }
    }, [target, type, options])
}

export default function EventListenersDemo() {
    const [clickCount, setClickCount] = useState(0);
    const [isEnabled, setIsEnabled] = useState(false);
    const [key, setKey] = useState(null);

    const handleWindowClick = useCallback(() => {
        setClickCount(c => c + 1);
    }, []);

    const handleKeyDown = useCallback((event) => {
        if (isEnabled) {
            setKey(event.key);
        }
    }, [isEnabled]);

    useEventListener(window, 'click', handleWindowClick);
    useEventListener(window, 'keydown', handleKeyDown);

    return (
        <div>
            <h3>1. Лічильник кліків по Window</h3>
            <p>Клікнули по вікну: {clickCount} разів</p>
            
            <hr />
            
            <h3>2. Останнє натискання клавіші</h3>
            <label>
                <input
                    type="checkbox"
                    checked={isEnabled}
                    onChange={(e) => setIsEnabled(e.target.checked)}
                />
                Відстежувати натискання клавіш
            </label>
            
            {isEnabled && <p>Остання клавіша: <strong>{key || '(натисніть щось)'}</strong></p>}
        </div>
    );
}