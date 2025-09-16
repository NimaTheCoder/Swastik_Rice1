export const parseDate = (str, splt) => {
    try {
        let mdy = "";
        if (splt != undefined) {
            mdy = str.split(splt)
        }
        else {
            mdy = str.split('/')
        }
        return new Date(mdy[2], mdy[1] - 1, mdy[0]);
    }
    catch (ex) {
        return "";
    }
}
export const addDays = (date, days) => {
    try {
        const newDate = new Date(Number(date));
        newDate.setDate(date.getDate() + days);
        return newDate;
    }
    catch (ex) {
        return "";
    }
}
export const isValidDate = (str) => {
    try {
        if (str == "") {
            return false;
        }
        else {
            let mdy = str.split('/');
            if (mdy.length == 3) {
                if (!isNaN(mdy[0]) && mdy[0] > 0 && mdy[0] <= 31) {
                    if (!isNaN(mdy[1]) && mdy[1] > 0 && mdy[1] <= 12) {
                        if (!isNaN(mdy[2]) && parseInt(mdy[2]) > 1920 && mdy[2].length == 4) {
                            return true;
                        }
                        else {
                            return false;
                        }
                    }
                    else {
                        return false;
                    }
                }
                else {
                    return false;
                }
            }
            else {
                return false;
            }

        }
    }
    catch (ex) {
        return "";
    }
}
export const getToday = () => {
    try {
        let today = new Date();

        let dd = today.getDate();
        let mm = today.getMonth();

        let yyyy = today.getFullYear();
        if (dd < 10) {
            dd = '0' + dd;
        }
        if (mm < 10) {
            mm = '0' + mm;
        }
        return new Date(yyyy, mm, dd);
    }
    catch (ex) {
        return "";
    }
}
export const getTodayString = (dev) => {
    try {
        let today = new Date();

        let dd = today.getDate();
        let mm = today.getMonth() + 1;

        let yyyy = today.getFullYear();
        if (dd < 10) {
            dd = '0' + dd;
        }
        if (mm < 10) {
            mm = '0' + mm;
        }
        if (dev == undefined) {
            return dd + '/' + mm + '/' + yyyy;
        }
        return dd + dev + mm + dev + yyyy;
    }
    catch (ex) {
        return "";
    }
}
export const getDateStringByDate = (today, dev) => {
    try {
        let dd = today.getDate();
        let mm = today.getMonth() + 1;

        let yyyy = today.getFullYear();
        if (dd < 10) {
            dd = '0' + dd;
        }
        if (mm < 10) {
            mm = '0' + mm;
        }
        if (dev == undefined) {
            return dd + '/' + mm + '/' + yyyy;
        }
        return dd + dev + mm + dev + yyyy;
    }
    catch (ex) {
        return "";
    }
}
export const datediff = (first, second) => {
    try {
        let Difference_In_Time = second.getTime() - first.getTime();
        let Difference_In_Days = Difference_In_Time / (1000 * 3600 * 24);
        return Difference_In_Days;
    }
    catch (ex) {
        return "";
    }
}

export const YYMMtoDDMM = (date, splt, dev) => {
    try {
        let mdy = "";
        if (splt == undefined) {
            mdy = date.split('-');
        }
        else {
            mdy = date.split(splt);
        }
        if (dev == undefined) {
            return mdy[2] + '/' + mdy[1] + '/' + mdy[0];
        }
        return mdy[2] + dev + mdy[1] + dev + mdy[0];
    }
    catch (ex) {
        return "";
    }
}

//FUL Month Name
export const GetMonthfromString = (date, splt) => {
    try {
        let month = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
        if (splt == undefined) {
            return month[parseInt(date.split('-')[1] - 1)];
        }
        else {
            return month[parseInt(date.split(splt)[1] - 1)];
        }
    }
    catch (ex) {
        return "";
    }

}
//for YYYY/MM/DD
export const GetDayfromString = (date, splt) => {
    try {
        let mdy = "";
        if (splt == undefined) {
            mdy = date.split('-');
        }
        else {
            mdy = date.split(splt);
        }
        return mdy[2];
    }
    catch (ex) {
        return "";
    }
}

//for JSON date
export const ConverDate = (date) => {
    try {
        return date.split('T')[0]
    }
    catch (ex) {
        return "";
    }
}

export const revDate = (str, splt, dev) => {
    try {
        let mdy = "";
        if (splt != undefined) {
            mdy = str.split(splt)
        }
        else {
            mdy = str.split('/')
        }
        if (dev == undefined) {
            return mdy[2] + '/' + mdy[1] + '/' + mdy[0];
        }
        return mdy[2] + dev + mdy[1] + dev + mdy[0];
    }
    catch (ex) {
        return "";
    }
}
export const getTodayStringBydate=(today)=> {
    var dd = today.getDate();
    var mm = today.getMonth() + 1;

    var yyyy = today.getFullYear();
    if (dd < 10) {
        dd = '0' + dd;
    }
    if (mm < 10) {
        mm = '0' + mm;
    }
    return dd + '/' + mm + '/' + yyyy;
}