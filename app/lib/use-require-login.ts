import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useMounted } from "./cart-store";
import { useUser } from "./shop-store";

export function useRequireLogin() {
  const router = useRouter();
  const pathname = usePathname();
  const user = useUser();
  const mounted = useMounted();

  useEffect(() => {
    if (mounted && !user) router.replace(`/login?next=${pathname}`);
  }, [mounted, user, pathname, router]);

  return user;
}
