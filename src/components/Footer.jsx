export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>@{currentYear} My React Journey Start</p>
      <p>Day 2 of 182 | Follow my progress on GitHub!</p>
    </footer>
  );
}
