import type { GetStaticPropsContext, InferGetStaticPropsType } from "next";
import Image from "next/image";
import { formatDisplayDate, formatExceededTime, mc } from "functions";
import { getArticle, getIds, sections } from "libs/content";
import { Footer, Meta, SideMenu } from "parts";
import letterIcon from "public/general/letter-icon.png";
import lettersBackground from "public/general/letters-background.png";
import materialIcon from "public/general/material-icon.png";
import materialsBackground from "public/general/materials-background.jpg";
import articleStyles from "styles/article.module.scss";
import letterStyles from "styles/letter.module.scss";
import materialStyles from "styles/material.module.scss";
import styles from "./[id].module.scss";

export async function getStaticPaths() {
  const paths = await Promise.all(
    sections.map(async (section) => (await getIds(section)).map((id) => ({ params: { section, id } })))
  );
  return { paths: paths.flat(), fallback: false };
}

type Params = { section: (typeof sections)[number]; id: string };

export async function getStaticProps({ params }: GetStaticPropsContext<Params>) {
  const { section, id } = params!;
  return { props: await getArticle(section, id) };
}

export default function Page({
  section,
  id,
  title,
  description,
  thumbnail,
  publishedAt,
  releasedAt,
  revisedAt,
  body
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const letter = section === "letters";
  return (
    <div className={styles.page}>
      <Meta
        pageTitle={title}
        pageDescription={description}
        pagePath={`/${section}/${id}`}
        pageImgPath={thumbnail.src}
        pageType="article"
      />
      <Image
        src={letter ? lettersBackground : materialsBackground}
        className={letter ? styles.lettersBackground : styles.background}
        alt=""
      />
      <SideMenu />
      <header className={styles.header}>
        <div className={styles.intro}>
          <Image
            className={styles.genreIcon}
            src={letter ? letterIcon : materialIcon}
            alt={letter ? "LETTER" : "MATERIAL"}
            width={100}
          />
          <span className={styles.title}>{title}</span>
        </div>
        <div className={styles.releasedAt}>{formatDisplayDate(letter ? publishedAt : releasedAt)}</div>
        <Image className={styles.image} src={thumbnail} width={600} alt={title} />
        <div className={styles.description}>{description}</div>
        <div className={styles.updatedAt} suppressHydrationWarning>
          {formatExceededTime(revisedAt)}
        </div>
      </header>
      <div className={styles.article}>
        <main
          className={mc(articleStyles.article, letter ? letterStyles.letter : materialStyles.material)}
          dangerouslySetInnerHTML={{ __html: body }}
        />
      </div>
      <Footer />
    </div>
  );
}
