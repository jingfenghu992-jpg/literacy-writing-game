type StarRewardProps = {
  count: number;
  label?: string;
};

export default function StarReward({ count, label = '获得星星' }: StarRewardProps) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-yellow-300 px-4 py-2 text-base font-black text-orange-900 shadow-lg">
      <span className="anim-twinkle text-xl">★</span>
      <span>{label} x {count}</span>
    </div>
  );
}
