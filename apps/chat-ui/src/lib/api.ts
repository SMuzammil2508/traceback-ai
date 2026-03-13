export async function sendMessage(message: string, userId?: string) {
  const res = await fetch('http://localhost:3001/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, userId }),
  });
  return res.json();
}
