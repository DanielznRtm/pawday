import messages from "../messages/en.json";

export default function HomePage() {
  return (
    <main>
      <h1>{messages.title}</h1>
      <p>{messages.tagline}</p>
      <p>{messages.description}</p>
      <p>{messages.simulated}</p>
    </main>
  );
}
