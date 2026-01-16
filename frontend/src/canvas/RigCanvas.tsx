import { useEffect, useMemo, useRef, useState } from 'react';
import { Layer, Line, Rect, Stage, Text, Circle } from 'react-konva';

const RigCanvas = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 900, height: 520 });

  useEffect(() => {
    if (!containerRef.current) {
      return undefined;
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry?.contentRect) {
        setSize({
          width: Math.max(320, entry.contentRect.width),
          height: Math.max(360, entry.contentRect.height),
        });
      }
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  const nodes = useMemo(
    () => [
      { id: 'anchor-a', x: 140, y: 120, label: 'Anchor A' },
      { id: 'pulley-b', x: 420, y: 180, label: 'Pulley B' },
      { id: 'motor-c', x: 680, y: 120, label: 'Motor C' },
      { id: 'load-d', x: 420, y: 360, label: 'Load D' },
    ],
    []
  );

  const ropes = [
    [140, 120, 420, 180, 680, 120],
    [420, 180, 420, 360],
  ];

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: 520,
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid #f0f0f0',
        background: '#fff',
      }}
    >
      <Stage width={size.width} height={size.height}>
        <Layer>
          <Rect width={size.width} height={size.height} fill="#f8fafc" />
          {ropes.map((points, index) => (
            <Line
              key={`rope-${index}`}
              points={points}
              stroke="#1677ff"
              strokeWidth={4}
              lineCap="round"
              lineJoin="round"
            />
          ))}
          {nodes.map((node) => (
            <Circle
              key={node.id}
              x={node.x}
              y={node.y}
              radius={18}
              fill="#ffffff"
              stroke="#1f1f1f"
              strokeWidth={2}
              shadowBlur={6}
              shadowColor="rgba(0,0,0,0.15)"
            />
          ))}
        </Layer>
        <Layer>
          {nodes.map((node) => (
            <Text
              key={`${node.id}-label`}
              x={node.x - 40}
              y={node.y + 24}
              text={node.label}
              fontSize={14}
              fill="#1f1f1f"
              width={80}
              align="center"
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
};

export default RigCanvas;
