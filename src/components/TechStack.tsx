import Image from "next/image";
import styles from "./TechStack.module.css";

const devicon = (name: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`;
const simpleIcon = (name: string) => `https://cdn.simpleicons.org/${name}`;

const logos: Record<string, string> = {
  Python: "/icons/tech/python.svg",
  FastAPI: "/icons/tech/fastapi.svg",
  PostgreSQL: "/icons/tech/postgresql.svg",
  "Next.js": "/icons/tech/nextdotjs.svg",
  TypeScript: "/icons/tech/typescript.svg",
  "GitHub Actions": "/icons/tech/githubactions.svg",
  React: devicon("react"),
  "React Native": devicon("react"),
  Expo: simpleIcon("expo"),
  PHP: devicon("php"),
  Laravel: devicon("laravel"),
  MariaDB: devicon("mariadb"),
  MySQL: devicon("mysql"),
  Linux: devicon("linux"),
  Git: devicon("git"),
  Stripe: simpleIcon("stripe"),
  TensorFlow: devicon("tensorflow"),
  Keras: simpleIcon("keras"),
  Pandas: devicon("pandas"),
  "Scikit-learn": devicon("scikitlearn"),
};

export default function TechStack({ items }: { items: string[] }) {
  return (
    <ul className={styles.stack} aria-label="Tech stack">
      {items.map((name) => (
        <li key={name}>
          {logos[name] && <Image src={logos[name]} alt="" width={20} height={20} unoptimized />}
          {name}
        </li>
      ))}
    </ul>
  );
}
