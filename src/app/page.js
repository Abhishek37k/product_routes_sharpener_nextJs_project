import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to the Products Store</h1>
      <p style={{ marginTop: "10px" }}>Explore our wide range of products!</p>
    </div>
  );
}
