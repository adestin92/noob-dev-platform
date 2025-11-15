export default function TopicPage({ params }: { params: { topic: string } }) {
  const { topic } = params;
  return (
    <main>
      <h1>Topic: {topic}</h1>
      <p>Tutorial content for {topic}.</p>
    </main>
  );
}
