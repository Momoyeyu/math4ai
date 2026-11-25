import { useState } from 'react';
import { toggleSolved, useSolved } from '../lib/study-store';

interface Props { id: string; title: string; source: string; reference: string }

export default function StudyTools({ id, title, source, reference }: Props) {
  const solved = useSolved().includes(id);
  const [question, setQuestion] = useState('');
  const [feedback, setFeedback] = useState('');
  const [progressError, setProgressError] = useState('');
  const [draft, setDraft] = useState('');

  async function copyQuestion() {
    let selection = '';
    const highlight = window.getSelection();
    const anchor = highlight?.anchorNode;
    if (anchor?.parentElement?.closest('.rich-text')) selection = highlight?.toString().trim() ?? '';
    const text = [
      `我在复习《人工智能数学方法》的「${title}」。`,
      `课件位置：${source}。题库路径：${reference}。`,
      selection ? `我选中的内容：${selection}` : '',
      `我卡在：${question.trim() || '（补充你不理解的公式或步骤）'}`,
      '请先用本题所需的最小基础解释这一行为什么成立，再手算一个小步骤让我跟上。',
    ].filter(Boolean).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setFeedback('已复制，可以粘贴到聊天里。');
      setDraft('');
    } catch {
      setDraft(text);
      setFeedback('请手动复制下方的提问草稿。');
    }
  }

  return (
    <section id="ask" className="study-tools" aria-label="复习操作">
      <div className="study-actions">
        <button className="button" type="button" aria-pressed={solved} onClick={() => {
          try { toggleSolved(id); setProgressError(''); }
          catch { setProgressError('无法保存复习进度。'); }
        }}>{solved ? '✓ 已掌握' : '标记为已掌握'}</button>
        <details className="question-panel">
          <summary className="button">提问</summary>
          <div className="question-form">
            <textarea aria-label="哪一步没看懂？" rows={3} value={question} onChange={event => setQuestion(event.target.value)}
              placeholder="哪一步没看懂？" />
            <button type="button" className="button" onClick={copyQuestion}>复制提问</button>
            <p className="feedback" role="status">{feedback}</p>
            {draft ? <textarea readOnly value={draft} aria-label="提问草稿" rows={6} onFocus={event => event.currentTarget.select()} /> : null}
          </div>
        </details>
      </div>
      <p className="feedback" role="status">{progressError}</p>
    </section>
  );
}
