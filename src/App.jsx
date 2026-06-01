import { useState } from 'react';

function App() {
  const [topic, setTopic] = useState('');
  const [titles, setTitles] = useState([]);

  const generateTitles = async () => {
    // 这里我们先模拟 AI 输出
    const simulatedAI = [
      `${topic} - 赚大钱秘诀`,
      `如何用${topic}赚钱`,
      `5分钟搞懂${topic}`,
      `${topic}教程：新手必看`,
      `轻松学会${topic}赚钱法`
    ];
    setTitles(simulatedAI);
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>AI TikTok 标题生成器 V1</h1>
      <input
        type="text"
        placeholder="输入你的视频主题"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        style={{ width: '300px', padding: '8px', marginRight: '8px' }}
      />
      <button onClick={generateTitles} style={{ padding: '8px 16px' }}>
        生成标题
      </button>
      <ul>
        {titles.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;