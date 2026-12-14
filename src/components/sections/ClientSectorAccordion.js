import { clientSectors } from "@/data/clients";
import Accordion from "@/components/ui/Accordion";
import styles from "./ClientSectorAccordion.module.css";

/** "Clients across sectors": one accordion item per sector, client name + service scope inside. */
export default function ClientSectorAccordion() {
  const items = clientSectors.map((sector) => ({
    q: sector.sector,
    a: (
      <ul className={styles.list}>
        {sector.clients.map((client, i) => (
          <li key={i} className={`${styles.row} ${!client.name ? styles.noteOnly : ""}`}>
            {client.name && <span className={styles.name}>{client.name}</span>}
            {client.services && <span className={styles.services}>{client.services}</span>}
          </li>
        ))}
      </ul>
    ),
  }));

  return <Accordion items={items} />;
}
