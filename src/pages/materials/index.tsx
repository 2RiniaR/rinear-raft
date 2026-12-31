import type { InferGetStaticPropsType } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSummaries, type Summary } from "libs/content";
import { formatExceededTime, formatDisplayDate, mc } from "functions";
import styles from "./index.module.scss";
import { Footer, Meta, SideMenu } from "parts";
import materialIconPic from "public/general/material-icon.png";
import backgroundPic from "public/general/materials-background.jpg";

const Page = ({ contents }: InferGetStaticPropsType<typeof getStaticProps>) => (
  <div className={styles.page}>
    <Meta
      pageTitle="MATERIALS"
      pageDescription="「Rinia」と名付けた一個人と、その観察により見つけた解釈「RineaR」。ただ抽象が漂うこの情景は、どこに行きつくんだろう。"
      pagePath="/materials"
      pageImgPath="/general/main.png"
      pageType="article"
    />

    <Image src={backgroundPic} className={styles.background} alt="" />
    <SideMenu />

    <header className={styles.header}>
      <Image className={styles.logo} src={materialIconPic} width={100} alt="MATERIALS" />
      <h1 className={styles.title}>MATERIALS</h1>
      <p className={styles.description}>作品と記録のギャラリー</p>
    </header>

    <main className={styles.list}>
      {contents.map((content) => (
        <ContentView {...content} key={content.id} />
      ))}
    </main>

    <Footer />
  </div>
);

const ContentView = (content: Summary) => (
  <Link href={`/materials/${content.id}`} className={mc(styles.item, content.important ? styles.important : "")}>
    <Image className={styles.icon} src={materialIconPic} alt="" width={150} />
    <Image className={styles.image} src={content.thumbnail} width={400} alt={content.title} />
    <div className={styles.info}>
      <div className={styles.head}>
        <div className={styles.releasedAt}>{formatDisplayDate(content.releasedAt)}</div>
        <div className={styles.title}>{content.title}</div>
      </div>
      <div className={styles.description}>{content.description}</div>
      <div className={styles.updatedAt} suppressHydrationWarning={true}>
        {formatExceededTime(content.revisedAt)}
      </div>
    </div>
  </Link>
);

export const getStaticProps = async () => {
  return { props: { contents: await getSummaries("materials") } };
};

export default Page;
