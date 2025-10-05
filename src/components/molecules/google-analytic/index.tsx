import { GENERAL } from "@/lib/constants";
import Script from "next/script";

export const GoogleAnalytic = () => {
  return (
    <>
      <Script
        strategy="lazyOnload"
        src={`https://www.googletagmanager.com/gtag/js?id=${GENERAL.APP_GOOGLE_ANALYTICS_ID}`}
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${GENERAL.APP_GOOGLE_ANALYTICS_ID}', {
                        page_path: window.location.pathname,
                    });
                `}
      </Script>
    </>
  );
};
