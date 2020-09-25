import * as moment from 'moment';

export const flattenObject = (obj) => {
  const flattened = {}

  Object.keys(obj).forEach((key) => {
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      Object.assign(flattened, flattenObject(obj[key]))
    } else {
      flattened[key] = obj[key]
    }
  })

  return flattened
}


export const SHORTDATE = (value: string) => {
  return moment(value).isValid() ? moment(value).format('YYYY-MM-D') : null ;
}
export const LONGDATE = (value: string) => {
  return moment(value).isValid() ? moment(value).format('YYYYMMDDT000000') : null ;
}

export const SORTSTRING = (a,b) => {return a.ShortName > b.ShortName ? 1 : -1}


