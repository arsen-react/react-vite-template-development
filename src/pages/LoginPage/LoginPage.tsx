import { useNavigate } from "react-router";
import { paths } from "@/config";
import { LoginForm } from "@/features";
import styles from "./LoginPage.module.css";

export function LoginPage() {
  const navigate = useNavigate();

  return (
    <main className={styles.root}>
      <div className={styles.panel}>
        <img src="/logo.svg" alt="" width={48} height={48} />
        <h1 className={styles.title}>Log in</h1>
        <LoginForm
          onLoggedIn={() => navigate(paths.dashboard, { replace: true })}
        />
      </div>
    </main>
  );
}
