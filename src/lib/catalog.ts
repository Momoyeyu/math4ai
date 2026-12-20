import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lesson } from './review';

export const chapters = [
  { id: '1', label: '降维与分解', title: '数据降维与矩阵分解', focus: '正交化、特征值、SVD 与 PCA' },
  { id: '2', label: '解析优化', title: '多元微分与解析优化', focus: '链式法则、Hessian、最小二乘与约束' },
  { id: '3.1–3.2', label: '梯度下降', title: '梯度下降与 Newton 法', focus: '步长、条件数与二阶近似' },
  { id: '3.3', label: '自适应梯度', title: '自适应梯度', focus: 'AdaGrad、RMSProp、Adam 与 AdamW' },
  { id: '3.4', label: 'Shampoo', title: '矩阵预条件与 Shampoo', focus: '双侧变换、Gram 矩阵与矩阵幂' },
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
    const terms = [title, summary, source, course?.title, id, body?.split('## 解题过程')[0]]
      .join(' ').replace(/\s+/g, ' ').toLowerCase();
    return { id, title, chapter, difficulty, terms };
  });
}
