import { HomeDemo } from "@/components/home/HomeDemo";
import { knowledgeRepository, selectDaily, taipeiDate } from "@/lib/knowledge";
export const dynamic = "force-dynamic";
export default async function HomePage() {
  const articles = await knowledgeRepository.list();
  const date = taipeiDate(new Date());
  return <HomeDemo daily={selectDaily(articles, date)} date={date} />;
}
