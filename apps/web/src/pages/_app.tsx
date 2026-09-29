import type { AppProps } from 'next/app';
import ThemeContextProvider from "@/hooks/useTheme";
import '@/styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <ThemeContextProvider>
        <Component {...pageProps} />
      </ThemeContextProvider>    
    </>
  )
}
