function MapRendering({itemsOfFruits}) {
  return (
    <>
      {itemsOfFruits.map((AlphabeticalItems,index) => {
        return (
          <Items
            key={index}
            AlphabeticalItems={AlphabeticalItems}
          ></Items>
        );
      })}
    </>
  );
}
export default MapRendering;
