import { useEffect, useRef } from 'react';

interface RadarChartProps {
  data: {
    interestMatch: number;
    skillMatch: number;
    timeMatch: number;
    goalMatch: number;
    categoryMatch: number;
    mbtiMatch: number;
    growthMatch: number;
  };
}

export default function RadarChart({ data }: RadarChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 120; // 增大半径

    // Draw radar chart
    const labels = ['兴趣匹配', '技能匹配', '时间匹配', '目标匹配', '类别匹配', 'MBTI匹配', '成长匹配'];
    const values = [
      data.interestMatch,
      data.skillMatch,
      data.timeMatch,
      data.goalMatch,
      data.categoryMatch,
      data.mbtiMatch,
      data.growthMatch
    ];

    // Draw grid (5个同心多边形)
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath();
      const stepRadius = (radius * i) / 5;
      for (let j = 0; j < labels.length; j++) {
        const angle = (j * 2 * Math.PI) / labels.length - Math.PI / 2;
        const x = centerX + stepRadius * Math.cos(angle);
        const y = centerY + stepRadius * Math.sin(angle);
        if (j === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.stroke();
      
      // 绘制网格线上的百分比标签
      if (i < 5) {
        ctx.fillStyle = '#9ca3af';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${i * 20}%`, centerX + stepRadius + 10, centerY);
      }
    }

    // Draw axes
    ctx.strokeStyle = '#e5e7eb';
    for (let i = 0; i < labels.length; i++) {
      const angle = (i * 2 * Math.PI) / labels.length - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + radius * Math.cos(angle),
        centerY + radius * Math.sin(angle)
      );
      ctx.stroke();
    }

    // Draw data area with gradient
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
    gradient.addColorStop(0, 'rgba(99, 102, 241, 0.1)');
    gradient.addColorStop(1, 'rgba(99, 102, 241, 0.4)');
    
    ctx.fillStyle = gradient;
    ctx.strokeStyle = 'rgb(99, 102, 241)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i < values.length; i++) {
      const angle = (i * 2 * Math.PI) / values.length - Math.PI / 2;
      const value = values[i] / 100;
      const x = centerX + radius * value * Math.cos(angle);
      const y = centerY + radius * value * Math.sin(angle);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Draw data points
    for (let i = 0; i < values.length; i++) {
      const angle = (i * 2 * Math.PI) / values.length - Math.PI / 2;
      const value = values[i] / 100;
      const x = centerX + radius * value * Math.cos(angle);
      const y = centerY + radius * value * Math.sin(angle);
      
      // 绘制数据点
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, 2 * Math.PI);
      ctx.fillStyle = 'rgb(99, 102, 241)';
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Draw labels
    ctx.fillStyle = '#374151';
    ctx.font = 'bold 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < labels.length; i++) {
      const angle = (i * 2 * Math.PI) / labels.length - Math.PI / 2;
      const labelRadius = radius + 35; // 标签距离中心的距离
      const x = centerX + labelRadius * Math.cos(angle);
      const y = centerY + labelRadius * Math.sin(angle);
      ctx.fillText(labels[i], x, y);
    }

    // Draw values on data points
    ctx.fillStyle = '#4f46e5';
    ctx.font = 'bold 11px sans-serif';
    for (let i = 0; i < values.length; i++) {
      const angle = (i * 2 * Math.PI) / values.length - Math.PI / 2;
      const value = values[i] / 100;
      const x = centerX + radius * value * Math.cos(angle);
      const y = centerY + radius * value * Math.sin(angle);
      
      // 根据角度调整文字位置，避免重叠
      const textOffset = 15;
      const textX = x + textOffset * Math.cos(angle);
      const textY = y + textOffset * Math.sin(angle);
      
      ctx.fillText(`${values[i]}%`, textX, textY);
    }
  }, [data]);

  return (
    <div className="w-full flex justify-center">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="max-w-md w-full"
      />
    </div>
  );
}
