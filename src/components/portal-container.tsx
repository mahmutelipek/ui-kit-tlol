import { createContext, useContext } from "react"

/*
 * Where dialogs, selects, tooltips and the like render. By default that is document.body.
 * A page can wrap a subtree in <PortalContainerContext.Provider value={element}> to keep portaled content inside it
 * (for example inside a themed or scoped wrapper).
 */
export const PortalContainerContext = createContext<HTMLElement | null>(null)
export const usePortalContainer = () => useContext(PortalContainerContext) ?? undefined
