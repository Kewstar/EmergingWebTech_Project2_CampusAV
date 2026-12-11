import SessionWrapper from "./SessionWrapper";
import NavBar from "./NavBar";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <SessionWrapper>
          <NavBar />
          {children}
        </SessionWrapper>
      </body>
    </html>
  );
}
