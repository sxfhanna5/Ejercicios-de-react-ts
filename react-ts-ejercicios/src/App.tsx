
import { GreetingCard } from "./components/GreetingCard";
import { LikeCounter } from "./components/LikeCounter";
import { RegisterForm } from "./components/RegisterForm";
import { DigitalClock } from "./components/DigitalClock";
import { PetGrid } from "./components/PetGrid";
import { ThemeToggle } from "./components/ThemeToggle";
import { CommentsSystem } from "./components/CommentsSystem";
import { CategoryDropdown } from "./components/CategoryDropdown";
import { FollowButton } from "./components/FollowButton";
import { PostFeed } from "./components/PostFeed";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.appContainer}>
  <h1 className={styles.title}>Ejercicios de React + TypeScript</h1>

  <div className={styles.content}>
    <GreetingCard name="Carlos" />
    <LikeCounter />
    <RegisterForm />
    <DigitalClock />
    <PetGrid />
    <ThemeToggle />
    <CommentsSystem />
    <CategoryDropdown />
    <FollowButton />
    <PostFeed />
  </div>
</div>

  );
}

export default App;
