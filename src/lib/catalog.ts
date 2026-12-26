import { getCollection, type CollectionEntry } from 'astro:content';
import { headingFor, moduleName, periodOf, type Lesson } from './review';

export const chapters = [
  { id: '1', title: '数据降维与矩阵分解' },
  { id: '2', title: '多元微分与解析优化' },
  { id: '3.1–3.2', title: '梯度下降与 Newton 法', preTitle: '驻点与二阶判别' },
  { id: '3.3', title: '自适应梯度', preTitle: 'Hessian 与光滑性' },
  { id: '3.4', title: '矩阵预条件与 Shampoo' },
] as const;

export async function getProblems() {
  const entries = await getCollection('problems');
  return chapters.flatMap(({ id }) =>
    entries.filter(({ data }) => data.chapter === id)
      .sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id))
  );
}

export async function getBasics() {
  return (await getCollection('common')).sort((a, b) => a.data.order - b.data.order);
}

export async function getKnowledgeCards() {
  return (await getCollection('cards')).sort((a, b) => a.data.title.localeCompare(b.data.title, 'zh-CN'));
}

export function reviewLessons(entries: CollectionEntry<'problems'>[]): Lesson[] {
  return entries.map(({ id, data, body }) => {
    const { title, chapter, difficulty, summary, source } = data;
    const course = chapters.find(item => item.id === chapter);
    const heading = course && headingFor(course, periodOf({ id, chapter }));
    const terms = [title, data.shortTitle, summary, source, heading, moduleName(chapter), id, body?.split('## 解题过程')[0]]
      .join(' ').replace(/\s+/g, ' ').toLowerCase();
    return { id, title: data.shortTitle ?? title, chapter, difficulty, terms };
  });
}
