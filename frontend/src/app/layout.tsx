import { ReactNode } from "react";
import "react-image-crop/dist/ReactCrop.css";
import Providers from "../components/providers/Providers";
import { mainFont } from "../components/providers/styles/fonts";

export interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout(props: RootLayoutProps) {
  const { children } = props;
  return (
    <html lang="en" className={mainFont.className}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
