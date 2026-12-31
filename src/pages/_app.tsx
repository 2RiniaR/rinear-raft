import { AppProps } from "next/app";
import "destyle.css";
import "styles/default.scss";

const App = ({ Component, pageProps }: AppProps) => <Component {...pageProps} />;

export default App;
