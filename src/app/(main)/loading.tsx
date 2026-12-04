const Loading = () => (
  <div className="~pt-[1rem]/[1.5rem] ~px-[0.75rem]/[1.5rem] 2xl:~px-[-10.75rem]/[15rem]">
    <div className="~h-[18rem]/[28rem] animate-pulse rounded-[1rem] bg-[#F8F5EE]" />
    <div className="grid grid-cols-2 ~gap-[1rem]/[3rem] ~pt-[1.5rem]/[3rem] lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="~h-[12rem]/[20rem] animate-pulse rounded-[0.75rem] bg-[#F8F5EE]"
        />
      ))}
    </div>
  </div>
);

export default Loading;
