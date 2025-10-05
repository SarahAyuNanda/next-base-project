"use client";

import { useController } from "@/components/molecules/lazy-iframe/controller";
import { Props } from "@/components/molecules/lazy-iframe/model";
import { LazyIframeSkeleton } from "@/components/molecules/lazy-iframe/skeleton";
import { cn } from "@/lib/utils";

export const LazeIframe = ({
  id,
  src,
  title,
  width,
  height,
  className,
  ...props
}: Props) => {
  const { isInView, ref, loading, setLoading } = useController();

  return (
    <div
      ref={ref}
      id={id}
      className={cn("h-full w-full bg-gray-200", className)}
      {...props}
    >
      {loading && <LazyIframeSkeleton />}

      {isInView && (
        <iframe
          src={src}
          title={title}
          allowFullScreen={true}
          onLoad={() => setLoading(false)}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation allow-top-navigation-by-user-activation allow-top-navigation-to-custom-protocols allow-downloads allow-modals allow-forms allow-pointer-lock allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation allow-top-navigation-by-user-activation allow-top-navigation-to-custom-protocols"
          className="h-full w-full"
          style={{
            width: width ?? undefined,
            height: height ?? undefined,
            minHeight: "300px",
          }}
        />
      )}
    </div>
  );
};
