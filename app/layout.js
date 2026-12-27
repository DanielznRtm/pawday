import messages from "../messages/en.json";

export const metadata = {
  title: messages.title,
  description: messages.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
