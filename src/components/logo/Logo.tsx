/* eslint-disable @typescript-eslint/no-unused-vars */
const Logo = (prop: { blacK?: boolean }) => {
  return (
    <div className="font-bold text-3xl">
      <span className="text-blue-900">M</span>
      <span className="text-red-500 mr-0.5">U</span>
      <span
        className={`text-lg ${
          prop?.blacK ? "text-gray-700" : "text-slate-200"
        }`}
      >
        HUB
      </span>
    </div>
  );
};

export default Logo;
