export const sumOfArray = (input) => {
    if (toString.call(input) !== "[object Array]")
        return false;
    var total = 0;
    for (var i = 0; i < input.length; i++) {
        if (isNaN(input[i])) {
            continue;
        }
        total += Number(input[i]);
    }
    return total;
}
export const changeFormat = (num) => {
    var num_parts = num.toString().split(".");
    num_parts[0] = num_parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return num_parts.join(".");
}
//Return Total Design Amount
export const updateAmount = (data) => {
    let totalPrice = 0, totalQuantity = 0;
    if (data != undefined) {
        for (let item of data) {
            let totalQtPerItem = sumOfArray(item.quantity);
            totalQuantity += totalQtPerItem;
            totalPrice += (item.wsp * totalQtPerItem);
        }
        return changeFormat(totalPrice.toFixed(2));    
    }
    else{
        return 0.0;
    }
    
}

export const removeDuplicate=(array)=>{
    let uniques = [...new Set(array)];
    return uniques;
}
