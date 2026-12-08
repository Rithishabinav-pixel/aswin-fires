import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import styles from "./Logo.module.css";

/**
 * Brand logo. Uses siteConfig.logo when available (on a white badge if the file has a white
 * background); otherwise renders the typographic mark (logo.jpg is not in seed-assets yet).
 */
export default function Logo({ size = "md", className = "" }) {

    return (
      <span className={`${styles.badge} ${styles[size]} ${className}`}>
        <Image src={siteConfig.logo} alt={siteConfig.name} width={300} height={79} className={styles.img} />
      </span>
    );


}

