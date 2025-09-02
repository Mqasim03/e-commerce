export const formatPrice = (price) => {
    return new Intl.NumberFormat('en-pk', {
        style: 'currency',
        currency: "pkr"
    }).format(price * 100);
}