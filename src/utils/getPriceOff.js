export const getPriceOff = (price , off)=>{
    const priceWithOff = price * off /100 ;
    const finalPrice = price - priceWithOff;
    return finalPrice;
}