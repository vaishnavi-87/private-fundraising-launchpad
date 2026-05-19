import '../src/globals.css';
import { WalletProvider } from '../src/context/WalletContext';

export default function App({ Component, pageProps }) {
  return (
    <WalletProvider>
      <Component {...pageProps} />
    </WalletProvider>
  );
}