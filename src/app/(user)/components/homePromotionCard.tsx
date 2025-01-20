export default function HomePromotionCard({ name, className }) {
  return (
    <>
      <div className={`w-full border-1 rounded-xl ${className} py-5`}>
        <p>{name}</p>
      </div>
    </>
  );
}
