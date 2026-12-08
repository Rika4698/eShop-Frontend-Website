const FlashSaleBanner = () => {
  
  return (
    <div
      className="w-full h-[300px] bg-[#179a49] rounded-sm center"
      style={{
        backgroundImage: "url('/flashsale.png')",
        backgroundSize: "object-fit",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    ></div>
  );
};

export default FlashSaleBanner;
