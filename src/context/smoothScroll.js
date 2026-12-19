import { createContext, useContext } from 'react'

export const SmoothScrollContext = createContext({ lenis: null })
export const useSmoothScroll = () => useContext(SmoothScrollContext)
