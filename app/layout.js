import "./globals.css";

export const metadata = {
  title: "清影片单",
  description: "清爽简约的经典电影浏览与搜索网站",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
