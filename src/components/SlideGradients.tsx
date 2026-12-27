/** Stacked gradient layers that cross-fade as a slider moves. Parent needs `relative isolate`. */
const SlideGradients = ({ gradients, active }: { gradients: string[]; active: number }) => (
  <div aria-hidden="true" className="absolute inset-0 -z-10">
    {gradients.map((g, i) => (
      <div
        key={g}
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ backgroundImage: g, opacity: i === active % gradients.length ? 1 : 0 }}
      />
    ))}
  </div>
);

export const DEEP_GRADIENTS = [
  "linear-gradient(135deg, #0078d4 0%, #003f7d 100%)",
  "linear-gradient(135deg, #7b4fd6 0%, #2b1a6b 100%)",
  "linear-gradient(135deg, #00857a 0%, #00373d 100%)",
  "linear-gradient(135deg, #c24a12 0%, #6b1530 100%)",
  "linear-gradient(135deg, #b4237a 0%, #43125c 100%)",
  "linear-gradient(135deg, #3556c9 0%, #101a4d 100%)",
  "linear-gradient(135deg, #2f7d32 0%, #0d3b2e 100%)",
  "linear-gradient(135deg, #5b6675 0%, #171c26 100%)",
];

export default SlideGradients;
