import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
    const location = useLocation()

    useEffect(() => {
        if (location.hash) {
            // Ex.: /#projetos -> rola até o elemento com id="projetos"
            document.querySelector(location.hash)?.scrollIntoView()
        } else {
            window.scrollTo(0, 0)
        }
    }, [location])
    return null
}