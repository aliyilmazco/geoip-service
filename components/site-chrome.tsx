import Link from "next/link";

export function SiteHeader({ current }: { current: "lookup" | "api" }) {
  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-current={current === "lookup" ? "page" : undefined}>
        GeoIP
      </Link>
      <nav aria-label="Main">
        <Link href="/docs" aria-current={current === "api" ? "page" : undefined}>
          API
        </Link>
        <a href="https://aliyilmaz.co">aliyilmaz.co</a>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        Your own IP address is not stored. Addresses you look up, their results,
        and your browser&rsquo;s user agent may be logged to run the service.
      </p>
      <p>
        <a href="https://db-ip.com">IP Geolocation by DB-IP</a>
      </p>
    </footer>
  );
}
