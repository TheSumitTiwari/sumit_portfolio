import Link from "next/link";
import portfolio from "@/config/portfolio";
import { Icon } from "@/lib/icons";

const Social = ({ containerStyles, iconStyles }) => {
  return (
    <div className={containerStyles}>
      {portfolio.socials.map((item, index) => {
        return (
          <Link
            key={index}
            href={item.url}
            aria-label={item.label}
            className={iconStyles}
            target={item.url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
          >
            <Icon name={item.icon} />
          </Link>
        );
      })}
    </div>
  );
};

export default Social;
