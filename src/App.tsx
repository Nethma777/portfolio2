import { hero } from './content';

// The sections are added in step 2.
export default function App() {
  return (
    <main>
      <h1>{hero.name}</h1>
      <p>{hero.role}</p>
    </main>
  );
}
